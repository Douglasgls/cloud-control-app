export const BRANDING = {
  name: 'Proxmox Cloud',
  shortName: 'Cloud Control',
  tagline: 'Conecte sua infraestrutura local Proxmox Cloud através de uma malha segura',
  description: 'O portal oficial de onboarding e controle de ambientes Proxmox Cloud. Conexão privada entre sua infraestrutura e seus dispositivos.',
  primaryColor: '#0066B2',
  links: {
    github: 'https://github.com/Douglasgls',
    githubRepo: 'https://github.com/Douglasgls/cloud-cliente',
    docs: '/como-funciona',
    // Links diretos configuráveis para download direto de instaladores e repositórios
    downloads: {
      linuxAgent: 'https://github.com/Douglasgls/cloud-cliente/releases/latest/download/client-linux.zip',
      windowsAgent: 'https://github.com/Douglasgls/cloud-cliente/releases/latest/download/client-windows.zip',
      clientRepo: 'https://github.com/Douglasgls/cloud-cliente',
      clientSourceZip: 'https://github.com/Douglasgls/cloud-cliente/archive/refs/heads/main.zip',
      apiRepo: 'https://github.com/Douglasgls/proxmox-manager-api',
      apiSourceZip: 'https://github.com/Douglasgls/proxmox-manager-api/archive/refs/heads/main.zip',
      appRepo: 'https://github.com/Douglasgls/proxmox-manager-app',
      appSourceZip: 'https://github.com/Douglasgls/proxmox-manager-app/archive/refs/heads/main.zip'
    }
  }
} as const;

