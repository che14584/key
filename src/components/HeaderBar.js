import { Nav } from '@douyinfe/semi-ui';
import {
  IconGithubLogo,
  IconMoon,
  IconSun,
} from '@douyinfe/semi-icons';
import { useSetTheme, useTheme } from '../context/Theme';
import BunnyIcon from './BunnyIcon';

const HeaderBar = () => {
  const theme = useTheme();
  const setTheme = useSetTheme();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        background: theme === 'dark'
          ? 'linear-gradient(135deg, #2A1A1E 0%, #1E1A2E 100%)'
          : 'linear-gradient(135deg, #FFF0F3 0%, #F0E6FF 50%, #FFF0F3 100%)',
        borderBottom: theme === 'dark'
          ? '1px solid rgba(255, 141, 161, 0.1)'
          : '1px solid rgba(255, 141, 161, 0.15)',
        boxShadow: '0 2px 12px rgba(255, 141, 161, 0.08)',
      }}
    >
      <Nav
        mode='horizontal'
        header={{
          text: (
            <span style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: '18px',
              background: 'linear-gradient(135deg, #FF8DA1, #C9A0DC)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Bunny Token
            </span>
          ),
          logo: (
            <div style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <BunnyIcon size={30} animated />
            </div>
          ),
        }}
        footer={
          <>
            {theme === 'dark' ? (
              <div
                style={{
                  cursor: 'pointer',
                  marginRight: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  transition: 'background 0.2s ease',
                }}
                onClick={() => setTheme(false)}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 141, 161, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <IconSun
                  size="large"
                  style={{ color: '#FFB347' }}
                />
              </div>
            ) : (
              <div
                style={{
                  cursor: 'pointer',
                  marginRight: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  transition: 'background 0.2s ease',
                }}
                onClick={() => setTheme(true)}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 141, 161, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <IconMoon
                  size="large"
                  style={{ color: '#C9A0DC' }}
                />
              </div>
            )}
            {process.env.REACT_APP_SHOW_ICONGITHUB === "true" && (
              <div
                style={{
                  cursor: 'pointer',
                  marginRight: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  transition: 'background 0.2s ease',
                }}
                onClick={() => window.open('https://github.com/Calcium-Ion/neko-api-key-tool', '_blank')}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 141, 161, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <IconGithubLogo
                  size="large"
                  style={{ color: 'var(--semi-color-text-2)' }}
                />
              </div>
            )}
          </>
        }
      />
    </div>
  );
};

export default HeaderBar;
