---
title: "DNS Server (dearly.com) – bind9"
date: 2023-10-10T08:12:20+07:00
tags: ["linux", "DNS"]
---

## Tutorial konfigurasi dns server di linux

## installl bind9

untuk installasi bind9 server di linux gunakan command ini:

```
sudo apt-get update
sudo apt-get install bind9
```

## Konfigurasi

pertama2 ubah dan buat file named.conf.local:

```
sudo nano /etc/bind/named.conf.local
```

isi file dengan:

```
zone "dearly.com" {
    type master;
    file "/etc/bind/db.dearly.com"; # Path to the zone file
};
```

ubah dearly.com dengan domain yang kita mau.

sekarang kita buat file db.dearly.com

sesuaikan dengan apa yang ditulis di named.conf.local

```
sudo nano /etc/bind/db.dearly.com
```

isi file seperti ini:

```
$TTL 1h
@       IN      SOA     ns1.dearly.com. admin.dearly.com. (
                    2023100301 ; Serial
                    1h         ; Refresh
                    15m        ; Retry
                    1w         ; Expire
                    1h         ; Negative Cache TTL
);

@       IN      NS      ns1.dearly.com.
@       IN      A       192.168.1.1
```

ubah ip yang ada dengan target ip yang anda mau.

## Restart server

gunakan command ini untuk restart server dns

```
sudo service bind9 restart
```

sekian terimakasih
