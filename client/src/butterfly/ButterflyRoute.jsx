import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';

const Report = lazy(() => import('./ButterflyReportPage'));

export default class ButterflyRoute extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <section role="alert"><h2>Отчёт временно недоступен</h2><Link to="/">На главную MBS</Link></section>;
    }
    return <Suspense fallback={<p role="status">Загрузка отчёта…</p>}><Report /></Suspense>;
  }
}
