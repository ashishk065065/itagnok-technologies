import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import GenderRevealInvite from './GenderRevealInvite.tsx';
import './index.css';

const isInvitationRoute = window.location.pathname.replace(/\/$/, '') === '/gender-reveal';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isInvitationRoute ? <GenderRevealInvite /> : <App />}
  </StrictMode>,
);
