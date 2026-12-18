---
title: "Openvpn"
date: 2024-12-03T08:03:03+07:00
---

## Openvpn Server Debian 11

### **1. Persiapan Awal**

- Pastikan server terhubung ke internet.
- Pastikan repository dari server telah disiapkan dan dapat diakses.

---

### **2. Cek Alamat IP Lokal**

Periksa IP lokal Debian Anda yang sedang berjalan dengan perintah berikut:

```bash
ip a
```

---

### **3. Instalasi Aplikasi VPN**

Install aplikasi PPTP VPN dengan perintah:

```bash
sudo apt update
sudo apt install pptpd
```

---

### **4. Konfigurasi IP Lokal dan Remote**

Edit file konfigurasi `pptpd.conf` untuk menentukan IP lokal dan remote:

```bash
sudo nano /etc/pptpd.conf
```

Tambahkan atau sesuaikan entri berikut:

```plaintext
localip 192.168.1.1
remoteip 192.168.1.100-200
```

---

### **5. Konfigurasi Name Server PPTP dan DNS**

Edit file `pptpd-options`:

```bash
sudo nano /etc/ppp/pptpd-options
```

Tambahkan atau perbarui entri berikut:

```plaintext
ms-dns 8.8.8.8
ms-dns 8.8.4.4
```

---

### **6. Buat Username dan Password**

Tambahkan username dan password untuk autentikasi di file `chap-secrets`:

```bash
sudo nano /etc/ppp/chap-secrets
```

Tambahkan format berikut:

```plaintext
username  pptpd  password  *
```

---

### **7. Restart Layanan**

Restart layanan networking dan aplikasi VPN:

```bash
sudo systemctl restart networking
sudo systemctl restart pptpd
```

---

### **8. Konfigurasi pada Client**

Pada sisi klien:

1. Buka **Network and Sharing Center**.
2. Tambahkan VPN menggunakan detail konfigurasi yang sesuai.

---
