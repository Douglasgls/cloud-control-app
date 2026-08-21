export const BRANDING = {
  name: 'Proxmox Cloud',
  shortName: 'Cloud Control',
  tagline: 'Conecte sua infraestrutura local Proxmox Cloud através de uma malha segura',
  description: 'O portal oficial de onboarding e controle de ambientes Proxmox Cloud. Conexão privada entre sua infraestrutura e seus dispositivos.',
  primaryColor: '#0066B2',
  links: {
    github: 'https://github.com',
    githubRepo: 'https://github.com/proxmox-cloud/agent',
    docs: '#como-funciona',
    // Links diretos configuráveis para download direto de instaladores
    downloads: {
      linuxAgent: 'https://github.com/proxmox-cloud/agent/releases/latest',
      windowsAgent: 'https://github.com/proxmox-cloud/agent/releases/latest',
      sourceCode: 'https://github.com/proxmox-cloud/agent'
    }
  }
} as const;
