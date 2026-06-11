/** * @license * SPDX-License-Identifier: Apache-2.0 */ import React, { useState } from 'react';
import { LoginContainer as LoginPage } from './login/LoginContainer';
import ModulesPage from './panel'; // Consolidated 6 main modules
import SalesPage from './panel/modul/sales';
import FinancePage from './panel/modul/keuangan';
import HRPage from './panel/modul/hr';
import GudangPage from './panel/modul/gudang';
import AuditPage from './panel/modul/audit';
import ServicePage from './panel/modul/service';
import ITPage from './panel/modul/it';
import LegalPage from './panel/modul/legal';
import ClientPage from './panel/modul/client';
import OwnerPage from './panel/modul/owner';
import OwnerFinansialPage from './panel/modul/owner-finansial';
import OwnerVerifikasiPage from './panel/modul/owner-verifikasi';
import OwnerKPIPage from './panel/modul/owner-kpi';
import OwnerRisikoPage from './panel/modul/owner-risiko'; import { Route, User } from './types'; export default function App() { const [user, setUser] = useState<User | null>(null); const [currentRoute, setCurrentRoute] = useState<Route>('modules'); const handleLogin = (loggedInUser: User) => { setUser(loggedInUser); setCurrentRoute('modules'); }; const handleLogout = () => { setUser(null); }; if (!user) { return <LoginPage onLogin={handleLogin} />; } if (currentRoute === 'modules') { return <ModulesPage user={user} onSelectModule={setCurrentRoute} onLogout={handleLogout} onUpdateUser={setUser} />; } const props = { user, onNavigate: setCurrentRoute }; const renderContent = () => { const lang = (localStorage.getItem('np_lang') as 'id' | 'en') || 'id'; switch (currentRoute) { case 'sales': return <SalesPage {...props} />; case 'keuangan': return <FinancePage {...props} />; case 'hr': return <HRPage {...props} />; case 'gudang': return <GudangPage {...props} />; case 'audit': return <AuditPage {...props} />; case 'service': return <ServicePage {...props} />; case 'it': return <ITPage {...props} />; case 'legal': return <LegalPage {...props} />; case 'client': return <ClientPage {...props} />; case 'owner': return <OwnerPage {...props} lang={lang} />; case 'owner-finansial': return <OwnerFinansialPage {...props} lang={lang} />; case 'owner-verifikasi': return <OwnerVerifikasiPage {...props} lang={lang} />; case 'owner-kpi': return <OwnerKPIPage {...props} lang={lang} />; case 'owner-risiko': return <OwnerRisikoPage {...props} lang={lang} />; default: return <ModulesPage user={user} onSelectModule={setCurrentRoute} onLogout={handleLogout} onUpdateUser={setUser} />; } }; return renderContent();
}
