---
title: "File Server"
date: 2024-02-20T08:11:12+07:00
tags: ["Samba", "File", "Linux"]
---

## How to setup file server on Debian / Ubuntu based distribution.

## Intalling Samba.

Pertama kita mulai dengan menginstall samba menggunakan apt, sebelum itu update dan upgrade apt terlebih dulu.

```
sudo apt update && sudo apt upgrade
```

lalu…

```
sudo apt install samba
```

tunggu hingga terinstall.

## Buat folder share ( Samba)

Selanjutnya kita buat folder Sambda yang untuk di share.

```
sudo mkdir -p /var/samba/public
```

lalu ubah permission dari folder tersebut.

```
sudo chmod 777 /var/samba/public
```

## Konfigurasi samba.

ubah isi dari file /etc/samba/smb.conf

```
[sambashare]
    comment =  smb
    path = /var/samba/public
    read only = no
    browsable = yes
    valid users= smbuser
```

## Buat user baru

kita tambahankan user baru khusus samba

```
sudo useradd smbuser
```

## Restart server

konfigurasi selesai kita tinggal restart server.

```
sudo systemctl restart samba
```

Sekian terimakasih.
