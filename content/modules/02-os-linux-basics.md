# 2 - Operating Systems & Linux Basics

## Operating System
The OS is the layer between the hardware and the applications. For example, we cannot install Chrome directly on the hardware. The OS is the middle man between the hardware and the software we want to use on our machine. The OS also manages how resources are allocated among the applications.

## Process
A small unit of work that runs on the computer.

## CPU
- Processes 1 task at a time. It switches between tasks so they run concurrently
- **Dual-core** means 2 processes in parallel
- **Quad-core** means 4 processes running in parallel

## RAM
Random Access Memory. It holds the memory of the applications currently running on the machine. All data in RAM is erased when the computer shuts down.

## Hard Disk
Data here is kept permanently. It is not erased when the computer shuts down.

## Memory swapping (memory management)
The OS swaps applications between RAM and the hard disk to manage memory. Applications the user is currently running stay in RAM, while applications not in use are moved to long-term storage like the hard drive.

## Storage on the hard drive
Data is stored in a meaningful way, not randomly. For example, Linux structures folders as a single tree, while Windows uses multiple root directories.

## I/O devices
The OS also manages I/O devices. It knows how to handle external devices like the keyboard, mouse, printer etc.

## Security
An OS manages users and the permissions assigned to them.

## Networking
Networking is another task the OS is responsible for.

## OS Components
1. **Kernel**: the layer between the applications and the hardware. The kernel starts the process for an app, allocates resources to the app, and cleans up the resources when the app shuts down. The kernel is a program made of device drivers, dispatchers, a scheduler, the file system etc.
2. **Application layer** on top of the kernel. For example, the different Linux distributions (Ubuntu, Mint, CentOS, Debian) have different application layers but are based on the same Linux kernel. Android is also based on the Linux kernel.
3. The **Linux kernel** is the most popular.
4. **macOS and iOS** are based on a different kernel called **Darwin**.
5. **Server operating systems** are made for servers. They are mostly based on Linux, lightweight and performant. Usually they only have a command line interface to interact with the kernel. There is no GUI.

## 3 main operating systems
- Linux, Windows and macOS
- Each OS has many versions
- The kernel stays the same, but the application layer improves

## macOS vs Linux
- macOS and Linux have a very similar command line and file structure, but Windows is completely different
- Where does the similarity come from? **Unix** was created in 1970, before Linux. **Linux** was created in 1991. Many operating systems were built on top of Unix, and the macOS kernel Darwin includes Unix.
- Many OSs came from Unix, so standards were created to keep them compatible. The standard said: "If an application should run on these OSs, it should implement these specific APIs, have these functions etc.", so apps could run on the different OS distributions that came from Unix.
- **POSIX** (Portable Operating System Interface) is the most popular standard.
- Linux was developed in parallel to Unix, so it doesn't contain Unix source code. Linux was created by **Linus Torvalds**.
- Linux was built on the same philosophy and concepts as Unix. Linux is not a version of Unix, it is a **clone** of Unix. Both Linux and macOS are **POSIX compliant**.
- Knowing Linux is a must for DevOps engineers because you need to work with servers and install configurations.
- Most DevOps technologies being developed today, including Docker, Kubernetes, Ansible etc., are Linux-native technologies.
- Focus on learning Linux and **Ubuntu**, the most popular distribution.

## Virtualisation
- Installing a virtual OS on a machine
- **Hypervisor**: e.g. VirtualBox, which works on all machines
- You can run multiple virtual machines on your computer through a hypervisor
- If something happens to the VM, it won't affect the main OS

## Types of hypervisors
- **Type 2 hypervisor**: creates a virtual machine on top of an OS (Hardware → OS → Hypervisor → Virtual OS). Typically used on personal computers. Use cases: testing how a web application performs across different OSs and browsers, learning and experimenting.
- **Type 1 hypervisor**: used for servers. The hypervisor is installed directly on the server hardware, so it's also called **bare metal**. It sits on top of the machine and controls the machine's resources directly. E.g. VMware ESXi, Microsoft Hyper-V.

## Type 1 hypervisors in the cloud
Big companies and cloud platforms use type 1 hypervisors to create and run their whole infrastructure. When you create a server instance on AWS, DigitalOcean, Google Cloud etc., you create a virtual machine on a physical server, and other users' instances may be VMs on the same physical server. These VMs are completely isolated: they don't know about each other, they don't share network or resources, and if something happens to one VM the other isn't affected.

**Advantages:**
- Hosting multiple VMs on one physical machine uses hardware resources efficiently
- Users can choose any combination of resources (RAM, CPU, storage)
- **Portability**: without virtualisation, the OS and applications are installed directly on the server, so if the hardware fails (e.g. the RAM or hard disk burns), the software and data are gone. With virtualisation, the OS is a portable file called a **virtual machine image (VMI)**. An image contains the OS, applications, browsers, editors, Jenkins, files, documents, pictures. You can copy it to any machine and take **snapshots** of it. If the VM dies because it was hacked, the configuration was broken or the hardware failed, you can run a snapshot on another computer with a hypervisor. This way your application and work are secure and not tied to one physical server.
