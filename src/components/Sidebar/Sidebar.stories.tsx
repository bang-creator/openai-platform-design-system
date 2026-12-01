import React from 'react';
import { Sidebar } from './Sidebar';

export default {
  title: 'Default / Shared / Sidebar',
  parameters: { layout: 'fullscreen' },
};

export const Default = () => (
  <Sidebar
    brandLabel="Default project"
    defaultActiveNavId="home"
    accountName="Thai Bang"
    accountSubtitle="Organization"
    navItems={[
      { id: 'home', label: 'Home', icon: 'home', href: '#home' },
      { id: 'responses', label: 'Responses', icon: 'chatBubble', href: '#responses' },
      { id: 'api-keys', label: 'API Keys', icon: 'key', href: '#api-keys' },
      { id: 'settings', label: 'Settings', icon: 'settings', href: '#settings' },
    ]}
  />
);
