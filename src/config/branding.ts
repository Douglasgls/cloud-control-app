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
    // Links diretos configuráveis para download direto de instaladores (sempre apontando para o latest)
    downloads: {
      linuxAgent: 'https://github.com/Douglasgls/cloud-cliente/releases/latest/download/client-linux.zip',
      windowsAgent: 'https://github.com/Douglasgls/cloud-cliente/releases/latest/download/client-windows.zip',
      apiRepo: 'https://github.com/Douglasgls/proxmox-manager-api.git',
      appRepo: 'https://github.com/Douglasgls/proxmox-manager-app.git'
    }
  }
} as const;

