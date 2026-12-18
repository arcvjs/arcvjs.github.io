---
title: "SSH Config Debian"
date: 2023-09-12T09:57:44+07:00
tags: ["Linux", "Networking"]
---

\#Configurasi SSH di Linux

## Update dan Upgrade repository

gunakan command apt untuk mengupdate and upgrade package yang sudah terinstall, sebagai best practice. jalankan perintah berikut di terminal linux anda.

```
sudo apt update && sudo apt upgrade
```

## Install openssh-server

gunakan apt package manager untuk menginstall openssh-server, jalankan perintah dibawah:

```
sudo apt install openssh-server -y
```

flag -y digunakan untuk menerima konfirmasi installasi (tidak wajib).

## Jalankan sshd service setiap boot

gunakan command systemctl untuk membuat sshd berjalan setiap linux di booting, jalankan perintah dibawah ini:

```
sudo systemctl enable ssd
```

## Jalankan server ssh

gunakan command dibawah ini untuk menjalankan ssh:

```
sudo systemctl start sshd
```

untuk memastikan ssh berjalan gunakan perintah:

```
sudo systemctl status sshd
```

sekian tutorial singkat saya, semoga membantu.
