#!/usr/bin/env python3
import json
import sqlite3
import os
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

DB_PATH = 'reservations.db'

# Veritabanını oluştur
def init_db():
    if not os.path.exists(DB_PATH):
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute('''
            CREATE TABLE reservations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                size INTEGER NOT NULL,
                date TEXT NOT NULL,
                note TEXT,
                createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        conn.commit()
        conn.close()
        print("✅ Veritabanı oluşturuldu")

class APIHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/api/reservation':
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length).decode('utf-8')
            
            try:
                data = json.loads(body)
                
                # Validasyon
                required = ['name', 'email', 'phone', 'size', 'date']
                if not all(k in data for k in required):
                    self.send_response(400)
                    self.send_header('Content-Type', 'application/json')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    self.wfile.write(json.dumps({
                        'error': 'Lütfen tüm zorunlu alanları doldurunuz.'
                    }).encode())
                    return
                
                conn = sqlite3.connect(DB_PATH)
                c = conn.cursor()
                c.execute('''
                    INSERT INTO reservations (name, email, phone, size, date, note)
                    VALUES (?, ?, ?, ?, ?, ?)
                ''', (
                    data['name'],
                    data['email'],
                    data['phone'],
                    data['size'],
                    data['date'],
                    data.get('note', '')
                ))
                conn.commit()
                reservation_id = c.lastrowid
                conn.close()
                
                self.send_response(201)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({
                    'success': True,
                    'message': 'Rezervasyon başarıyla kaydedildi!',
                    'id': reservation_id
                }).encode())
            
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode())
        else:
            self.send_response(404)
            self.end_headers()
    
    def do_GET(self):
        if self.path == '/api/reservations':
            try:
                conn = sqlite3.connect(DB_PATH)
                conn.row_factory = sqlite3.Row
                c = conn.cursor()
                c.execute('SELECT * FROM reservations ORDER BY date DESC')
                rows = c.fetchall()
                conn.close()
                
                data = [dict(row) for row in rows]
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({
                    'success': True,
                    'data': data
                }).encode())
            
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode())
        else:
            self.send_response(404)
            self.end_headers()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
    
    def log_message(self, format, *args):
        return  # Sessiz mod

if __name__ == '__main__':
    init_db()
    server = HTTPServer(('localhost', 3000), APIHandler)
    print("🚀 Backend sunucusu http://localhost:3000 adresinde çalışıyor")
    print("📄 Anasayfa: http://localhost:8000")
    print("⌨️  CTRL+C ile durdur\n")
    server.serve_forever()

