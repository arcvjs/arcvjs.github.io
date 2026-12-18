---
title: "DHCP Server configuration di linux"
date: 2023-10-10T08:12:15+07:00
tags: ["Linux", "Dchp"]
---

## Cara konfigurasi DHCP Server di linux

dalam tutorial ini, saya akan menjelaskan cara konfigurasi dchp server di debian linux.
Saaya akan menggunakan isc-dhcp-server.

## Installasi isc-dhcp-server

Untuk menginstall isc-dhcp-server, saya akan menggunakan apt:

```
sudo apt-get update
sudo apt-uget install isc-dhcp-server
```

## Konfigurasi

gunakan command ini untuk mengubah file konfigurasi:

```
sudo nano /etc/dhcp/dhcpd.conf
```

berikut contoh konfigurasi

```
subnet 192.168.1.0 netmask 255.255.255.0 {
    range 192.168.1.100 192.168.1.200;
    option routers 192.168.1.1;
    option domain-name-servers 8.8.8.8, 8.8.4.4;
    option subnet-mask 255.255.255.0;
    option broadcast-address 192.168.1.255;
    default-lease-time 600;
    max-lease-time 7200;
}
```

setelah itu kita perlu mengubah dafault interface di file /etc/default/isc-dhcp-server

```
INTERFACES="eth0"
```

## Restart server

gunakan command ini:

```
sudo service isc-dhcp-server restart
```

atau systemctl jika service tidak ditemukan

```
sudo systemctl restart isc-dhcp-server
```

## Check error

gunakan command ini untuk test apakah ada error

```
sudo dhcpd -t
```

Sekian terimakasih.
