import React from 'react';
import { Home, Search, PlaySquare, Monitor, Layout, Plus, Download, X } from 'lucide-react';

const Sidebar = () => {
    const icons = [
        { icon: Search, label: 'Search' },
        { icon: Home, label: 'Home', active: true },
        { icon: PlaySquare, label: 'New' },
        { icon: Monitor, label: 'TV Shows' },
        { icon: Layout, label: 'Movies' },
        { icon: Plus, label: 'My List' },
        { icon: Download, label: 'Downloads' },
    ];

    return (
        <div className="sidebar">
            <div className="sidebar__logo">
                <span style={{ color: 'var(--netflix-red)', fontWeight: '800', fontSize: '1.5rem' }}>N</span>
            </div>
            <div className="sidebar__icons">
                {icons.map((item, index) => (
                    <div key={index} className={`sidebar__icon ${item.active ? 'active' : ''}`} title={item.label}>
                        <item.icon size={24} />
                    </div>
                ))}
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          height: 100vh;
          width: 80px;
          background-color: var(--netflix-dark);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px 0;
          z-index: 1000;
          border-right: 1px solid #333;
        }
        .sidebar__logo {
          margin-bottom: 40px;
        }
        .sidebar__icons {
          display: flex;
          flex-direction: column;
          gap: 30px;
          flex: 1;
        }
        .sidebar__icon {
          color: var(--netflix-gray);
          cursor: pointer;
          transition: var(--transition);
          display: flex;
          justify-content: center;
          position: relative;
        }
        .sidebar__icon:hover {
          color: var(--netflix-white);
        }
        .sidebar__icon.active {
          color: var(--netflix-white);
        }
        .sidebar__icon.active::before {
          content: '';
          position: absolute;
          left: -20px;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 20px;
          background-color: var(--netflix-red);
        }
      `}} />
        </div>
    );
};

export default Sidebar;
