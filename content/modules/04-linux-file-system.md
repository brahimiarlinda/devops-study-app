# 4 - Linux File System

## Structure
- Linux uses a **hierarchical tree structure**
- Everything starts at the **root directory `/`**:
  - `/home`
  - `/bin`
  - `/sbin`
  - `/usr`
  - `/lib`
  - `/var`
  - `/opt`
  - `/etc`
  - `/tmp`
  - `/boot`
  - `/dev`

## Windows comparison
Windows has multiple root folders (drive letters), e.g.:
- **A**: removable disk
- **B**: removable disk
- **C**: local disk, the internal hard drive
- **D**: data

## My file system in the VM
- `/home/arlinda`: my personal files (Desktop, Downloads and so on)
- `/run/media/arlinda` or `/media`: where USB sticks and CDs show up, like the Guest Additions disc earlier
- `/etc`: system settings files
- `/usr` and `/opt`: installed programs

## Home directory
- `/home` is where all users' spaces are located. Each user has their own space in the home directory, except the **root user**, who has a separate isolated folder.
