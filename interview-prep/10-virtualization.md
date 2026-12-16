# Virtualization

[Interview prep index](README.md) · Roadmap: [Layer 1](../roadmap/01-systems-and-hardware/) · Source: *DevOps Interview Q&A: Tool by Tool* (10. Virtualization)

## Proxmox VE

1. **What is Proxmox VE?** An open-source virtualization platform running KVM virtual machines and LXC containers with a web UI.
2. **VM vs LXC container?** A VM has its own kernel and stronger isolation. LXC shares the host kernel and is lighter.
3. **What is a Proxmox cluster?** Several nodes managed together, supporting live migration and high availability.
4. **Storage options?** Local, LVM, ZFS, Ceph and NFS.
5. **How do you back up?** Proxmox backup jobs (vzdump) or Proxmox Backup Server, with snapshots for quick rollback.
6. **What are templates and cloud-init?** Templates are cloneable base VMs, and cloud-init injects hostname, keys and network on first boot.
