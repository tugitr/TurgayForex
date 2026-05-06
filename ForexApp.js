'use client'
import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'forex-tracker-v2'

const initialData = { trades: [], exchanges: [], withdrawals: [], rates: [] }

function useStorage() {
  const [data, setData] = useState(initialData)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY)
      if (s) setData(JSON.parse(s))
    } catch (e) {}
    setLoaded(true)
  }, [])

  const update = useCallback((fn) => {
    setData(prev => {
      const next = fn(prev)
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch (e) {}
      return next
    })
  }, [])

  return { data, update, loaded }
}

function today() { return new Date().toISOString().slice(0, 10) }

function fmt(val, cur = 'TRY') {
  const sym = { TRY: '₺', USD: '$', EUR: '€', GBP: '£' }[cur] || ''
  const n = parseFloat(val || 0)
  return `${sym}${Math.abs(n).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

const CURRENCIES = ['TRY', 'USD', 'EUR', 'GBP']
const PARITIES = ['EUR/USD', 'USD/TRY', 'EUR/TRY', 'GBP/USD', 'GBP/TRY', 'XAU/USD']

const s = {
  // Layout
  app: { display: 'flex', minHeight: '100vh', flexDirection: 'column' },
  topbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 2rem', height: '56px', borderBottom: '1px solid #3B4252',
    background: '#2E3440', position: 'sticky', top: 0, zIndex: 100,
  },
  logo: { fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 800, color: '#88C0D0', letterSpacing: '-0.02em' },
  logoDot: { color: '#A3BE8C' },
  topbarRight: { display: 'flex', gap: '1.5rem', alignItems: 'center' },
  topbarStat: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end' },
  topbarLabel: { fontSize: '10px', color: '#4C566A', textTransform: 'uppercase', letterSpacing: '0.08em' },
  topbarValue: { fontSize: '14px', fontWeight: 500, color: '#D8DEE9', fontFamily: 'var(--font-mono)' },

  main: { flex: 1, padding: '2rem', maxWidth: '1100px', margin: '0 auto', width: '100%' },

  // Metrics
  metricsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: '#3B4252', border: '1px solid #3B4252', borderRadius: '10px', overflow: 'hidden', marginBottom: '2rem' },
  metricCard: { background: '#2E3440', padding: '1.25rem 1.5rem' },
  metricLabel: { fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#4C566A', marginBottom: '8px' },
  metricValue: { fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: '#D8DEE9', letterSpacing: '-0.02em' },

  // Tabs
  tabRow: { display: 'flex', gap: '2px', marginBottom: '1.5rem', background: '#3B4252', padding: '3px', borderRadius: '8px', width: 'fit-content' },
  tab: { padding: '7px 18px', fontSize: '12px', fontWeight: 500, cursor: 'pointer', border: 'none', background: 'none', color: '#4C566A', borderRadius: '6px', fontFamily: 'var(--font-mono)', letterSpacing: '0.02em', transition: 'all 0.15s' },
  tabActive: { background: '#434C5E', color: '#88C0D0' },

  // Grid
  twoCol: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' },
  threeCol: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' },

  // Card
  card: { background: '#3B4252', border: '1px solid #434C5E', borderRadius: '10px', padding: '1.5rem', marginBottom: '1rem' },
  cardTitle: { fontFamily: 'var(--font-display)', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4C566A', marginBottom: '1.25rem' },

  // Form
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4C566A' },
  input: {
    width: '100%', padding: '9px 12px', fontSize: '13px', fontFamily: 'var(--font-mono)',
    border: '1px solid #434C5E', borderRadius: '6px',
    background: '#2E3440', color: '#D8DEE9', outline: 'none',
    transition: 'border-color 0.15s',
  },
  select: {
    width: '100%', padding: '9px 12px', fontSize: '13px', fontFamily: 'var(--font-mono)',
    border: '1px solid #434C5E', borderRadius: '6px',
    background: '#2E3440', color: '#D8DEE9', outline: 'none',
    cursor: 'pointer',
  },
  btn: {
    display: 'inline-flex', alignItems: 'center', gap: '6px',
    padding: '9px 20px', fontSize: '12px', fontWeight: 500,
    cursor: 'pointer', border: '1px solid #88C0D0', borderRadius: '6px',
    background: 'transparent', color: '#88C0D0', fontFamily: 'var(--font-mono)',
    letterSpacing: '0.04em', marginTop: '1rem', transition: 'all 0.15s',
  },

  // Table
  tableWrap: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '12px' },
  th: { padding: '8px 12px', textAlign: 'left', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4C566A', borderBottom: '1px solid #434C5E', fontFamily: 'var(--font-mono)' },
  td: { padding: '11px 12px', borderBottom: '1px solid #3B4252', color: '#D8DEE9', verticalAlign: 'middle', fontFamily: 'var(--font-mono)' },

  // Badge
  badge: { display: 'inline-block', padding: '2px 8px', borderRadius: '3px', fontSize: '11px', fontWeight: 500, fontFamily: 'var(--font-mono)', letterSpacing: '0.02em' },

  empty: { textAlign: 'center', padding: '2.5rem', color: '#4C566A', fontSize: '12px', letterSpacing: '0.04em' },

  delBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#4C566A', fontSize: '14px', padding: '3px 7px', borderRadius: '4px', transition: 'color 0.15s', fontFamily: 'var(--font-mono)' },
}

function Badge({ type, children }) {
  const colors = {
    green: { background: '#2d3d2a', color: '#A3BE8C', border: '1px solid #3d5438' },
    red: { background: '#3d2626', color: '#BF616A', border: '1px solid #5a3232' },
    blue: { background: '#263040', color: '#88C0D0', border: '1px solid #2e4060' },
    amber: { background: '#3d3520', color: '#EBCB8B', border: '1px solid #5a4e28' },
    purple: { background: '#352d3d', color: '#B48EAD', border: '1px solid #4d3e5a' },
  }
  return <span style={{ ...s.badge, ...colors[type] }}>{children}</span>
}

function Field({ label, children }) {
  return (
    <div style={s.fieldGroup}>
      <label style={s.label}>{label}</label>
      {children}
    </div>
  )
}

function Input(props) {
  return <input style={s.input} {...props} />
}

function Select({ children, ...props }) {
  return <select style={s.select} {...props}>{children}</select>
}

function DelBtn({ onClick }) {
  return <button style={s.delBtn} onClick={onClick} title="Sil">×</button>
}

// ── Tabs ──────────────────────────────────────────────
const TABS = [
  { id: 'gunluk', label: '/ kazanç' },
  { id: 'borsa', label: '/ borsalar' },
  { id: 'cekim', label: '/ çekim' },
  { id: 'doviz', label: '/ kurlar' },
]

// ── Main App ──────────────────────────────────────────
export default function ForexApp() {
  const { data, update, loaded } = useStorage()
  const [tab, setTab] = useState('gunluk')

  // Form states
  const [gForm, setGForm] = useState({ tarih: today(), borsa: '', parite: 'EUR/USD', para: 'USD', kazanc: '', not: '' })
  const [bForm, setBForm] = useState({ ad: '', tur: 'Forex broker', sermaye: '', para: 'USD' })
  const [cForm, setCForm] = useState({ tarih: today(), borsa: '', miktar: '', para: 'USD', yontem: 'Banka havalesi' })
  const [dForm, setDForm] = useState({ tarih: today(), parite: 'USD/TRY', oran: '' })

  const totalProfit = data.trades.reduce((s, t) => s + parseFloat(t.kazanc || 0), 0)
  const totalWithdraw = data.withdrawals.reduce((s, w) => s + parseFloat(w.miktar || 0), 0)

  const addTrade = () => {
    if (!gForm.kazanc) return
    update(d => ({ ...d, trades: [{ ...gForm, id: Date.now() }, ...d.trades] }))
    setGForm(f => ({ ...f, kazanc: '', not: '', parite: 'EUR/USD' }))
  }

  const addExchange = () => {
    if (!bForm.ad) return
    update(d => ({ ...d, exchanges: [...d.exchanges, { ...bForm, id: Date.now() }] }))
    setBForm(f => ({ ...f, ad: '', sermaye: '' }))
  }

  const addWithdrawal = () => {
    if (!cForm.miktar) return
    update(d => ({ ...d, withdrawals: [{ ...cForm, id: Date.now() }, ...d.withdrawals] }))
    setCForm(f => ({ ...f, miktar: '' }))
  }

  const addRate = () => {
    if (!dForm.oran) return
    update(d => ({ ...d, rates: [{ ...dForm, id: Date.now() }, ...d.rates] }))
    setDForm(f => ({ ...f, oran: '' }))
  }

  const del = (key, id) => update(d => ({ ...d, [key]: d[key].filter(x => x.id !== id) }))

  if (!loaded) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: '#4C566A', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em' }}>
      YÜKLENİYOR...
    </div>
  )

  const exchangeNames = data.exchanges.map(e => e.ad)

  return (
    <div style={s.app}>
      {/* Topbar */}
      <header style={s.topbar}>
        <div style={s.logo}>forex<span style={s.logoDot}>.</span>takip</div>
        <div style={s.topbarRight}>
          <div style={s.topbarStat}>
            <span style={s.topbarLabel}>toplam kazanç</span>
            <span style={{ ...s.topbarValue, color: totalProfit >= 0 ? '#A3BE8C' : '#BF616A' }}>
              {totalProfit >= 0 ? '+' : '-'}{fmt(totalProfit, 'TRY')}
            </span>
          </div>
          <div style={s.topbarStat}>
            <span style={s.topbarLabel}>işlem</span>
            <span style={s.topbarValue}>{data.trades.length}</span>
          </div>
        </div>
      </header>

      <main style={s.main}>
        {/* Metrics */}
        <div style={s.metricsGrid}>
          {[
            { label: 'Net Kazanç', value: `${totalProfit >= 0 ? '+' : '-'}${fmt(totalProfit, 'TRY')}`, color: totalProfit >= 0 ? '#A3BE8C' : '#BF616A' },
            { label: 'Toplam Çekim', value: fmt(totalWithdraw, 'TRY'), color: '#D8DEE9' },
            { label: 'İşlem Sayısı', value: data.trades.length, color: '#88C0D0' },
            { label: 'Kayıtlı Borsa', value: data.exchanges.length, color: '#B48EAD' },
          ].map((m, i) => (
            <div key={i} style={s.metricCard}>
              <div style={s.metricLabel}>{m.label}</div>
              <div style={{ ...s.metricValue, color: m.color }}>{m.value}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={s.tabRow}>
          {TABS.map(t => (
            <button key={t.id} style={{ ...s.tab, ...(tab === t.id ? s.tabActive : {}) }} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Günlük Kazanç */}
        {tab === 'gunluk' && (
          <>
            <div style={s.card}>
              <div style={s.cardTitle}>— yeni işlem</div>
              <div style={s.twoCol}>
                <Field label="Tarih"><Input type="date" value={gForm.tarih} onChange={e => setGForm(f => ({ ...f, tarih: e.target.value }))} /></Field>
                <Field label="Borsa">
                  <Select value={gForm.borsa} onChange={e => setGForm(f => ({ ...f, borsa: e.target.value }))}>
                    <option value="">Seç...</option>
                    {exchangeNames.map(n => <option key={n}>{n}</option>)}
                  </Select>
                </Field>
              </div>
              <div style={s.threeCol}>
                <Field label="Parite">
                  <Select value={gForm.parite} onChange={e => setGForm(f => ({ ...f, parite: e.target.value }))}>
                    {PARITIES.map(p => <option key={p}>{p}</option>)}
                  </Select>
                </Field>
                <Field label="Para Birimi">
                  <Select value={gForm.para} onChange={e => setGForm(f => ({ ...f, para: e.target.value }))}>
                    {CURRENCIES.map(c => <option key={c}>{c}</option>)}
                  </Select>
                </Field>
                <Field label="Kazanç / Kayıp">
                  <Input type="number" placeholder="+ kazanç  — kayıp" value={gForm.kazanc} onChange={e => setGForm(f => ({ ...f, kazanc: e.target.value }))} />
                </Field>
              </div>
              <Field label="Not"><Input placeholder="opsiyonel..." value={gForm.not} onChange={e => setGForm(f => ({ ...f, not: e.target.value }))} /></Field>
              <button style={s.btn} onClick={addTrade}>+ ekle</button>
            </div>

            <div style={s.card}>
              <div style={s.cardTitle}>— işlem geçmişi</div>
              <div style={s.tableWrap}>
                <table style={s.table}>
                  <thead>
                    <tr>
                      {['Tarih', 'Borsa', 'Parite', 'Kazanç/Kayıp', 'Not', ''].map(h => <th key={h} style={s.th}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {data.trades.length === 0 && (
                      <tr><td colSpan={6} style={s.td}><div style={s.empty}>// henüz işlem yok</div></td></tr>
                    )}
                    {data.trades.map(t => (
                      <tr key={t.id}>
                        <td style={{ ...s.td, color: '#4C566A' }}>{t.tarih}</td>
                        <td style={s.td}><Badge type="blue">{t.borsa || '—'}</Badge></td>
                        <td style={{ ...s.td, color: '#88C0D0' }}>{t.parite}</td>
                        <td style={s.td}>
                          <Badge type={parseFloat(t.kazanc) >= 0 ? 'green' : 'red'}>
                            {parseFloat(t.kazanc) >= 0 ? '+' : '-'}{fmt(t.kazanc, t.para)} {t.para}
                          </Badge>
                        </td>
                        <td style={{ ...s.td, color: '#4C566A' }}>{t.not || '—'}</td>
                        <td style={s.td}><DelBtn onClick={() => del('trades', t.id)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Borsalar */}
        {tab === 'borsa' && (
          <>
            <div style={s.card}>
              <div style={s.cardTitle}>— borsa ekle</div>
              <div style={s.twoCol}>
                <Field label="Borsa Adı"><Input placeholder="IC Markets, XM..." value={bForm.ad} onChange={e => setBForm(f => ({ ...f, ad: e.target.value }))} /></Field>
                <Field label="Tür">
                  <Select value={bForm.tur} onChange={e => setBForm(f => ({ ...f, tur: e.target.value }))}>
                    {['Forex broker', 'CFD platformu', 'Kripto borsa', 'Diğer'].map(t => <option key={t}>{t}</option>)}
                  </Select>
                </Field>
              </div>
              <div style={s.twoCol}>
                <Field label="Başlangıç Sermayesi"><Input type="number" placeholder="0" value={bForm.sermaye} onChange={e => setBForm(f => ({ ...f, sermaye: e.target.value }))} /></Field>
                <Field label="Para Birimi">
                  <Select value={bForm.para} onChange={e => setBForm(f => ({ ...f, para: e.target.value }))}>
                    {CURRENCIES.map(c => <option key={c}>{c}</option>)}
                  </Select>
                </Field>
              </div>
              <button style={s.btn} onClick={addExchange}>+ ekle</button>
            </div>

            <div style={s.card}>
              <div style={s.cardTitle}>— kayıtlı borsalar</div>
              <div style={s.tableWrap}>
                <table style={s.table}>
                  <thead>
                    <tr>{['Borsa', 'Tür', 'Sermaye', 'İşlem', ''].map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {data.exchanges.length === 0 && <tr><td colSpan={5} style={s.td}><div style={s.empty}>// henüz borsa eklenmedi</div></td></tr>}
                    {data.exchanges.map(e => (
                      <tr key={e.id}>
                        <td style={{ ...s.td, fontWeight: 500, color: '#ECEFF4' }}>{e.ad}</td>
                        <td style={s.td}><Badge type="amber">{e.tur}</Badge></td>
                        <td style={{ ...s.td, color: '#88C0D0' }}>{fmt(e.sermaye, e.para)} {e.para}</td>
                        <td style={{ ...s.td, color: '#4C566A' }}>{data.trades.filter(t => t.borsa === e.ad).length}</td>
                        <td style={s.td}><DelBtn onClick={() => del('exchanges', e.id)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Para Çekimi */}
        {tab === 'cekim' && (
          <>
            <div style={s.card}>
              <div style={s.cardTitle}>— çekim kaydet</div>
              <div style={s.twoCol}>
                <Field label="Tarih"><Input type="date" value={cForm.tarih} onChange={e => setCForm(f => ({ ...f, tarih: e.target.value }))} /></Field>
                <Field label="Borsa">
                  <Select value={cForm.borsa} onChange={e => setCForm(f => ({ ...f, borsa: e.target.value }))}>
                    <option value="">Seç...</option>
                    {exchangeNames.map(n => <option key={n}>{n}</option>)}
                  </Select>
                </Field>
              </div>
              <div style={s.threeCol}>
                <Field label="Miktar"><Input type="number" placeholder="0" value={cForm.miktar} onChange={e => setCForm(f => ({ ...f, miktar: e.target.value }))} /></Field>
                <Field label="Para Birimi">
                  <Select value={cForm.para} onChange={e => setCForm(f => ({ ...f, para: e.target.value }))}>
                    {CURRENCIES.map(c => <option key={c}>{c}</option>)}
                  </Select>
                </Field>
                <Field label="Yöntem">
                  <Select value={cForm.yontem} onChange={e => setCForm(f => ({ ...f, yontem: e.target.value }))}>
                    {['Banka havalesi', 'Kredi kartı', 'Kripto', 'Diğer'].map(t => <option key={t}>{t}</option>)}
                  </Select>
                </Field>
              </div>
              <button style={s.btn} onClick={addWithdrawal}>+ kaydet</button>
            </div>

            <div style={s.card}>
              <div style={s.cardTitle}>— çekim geçmişi</div>
              <div style={s.tableWrap}>
                <table style={s.table}>
                  <thead>
                    <tr>{['Tarih', 'Borsa', 'Miktar', 'Yöntem', ''].map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {data.withdrawals.length === 0 && <tr><td colSpan={5} style={s.td}><div style={s.empty}>// henüz çekim yok</div></td></tr>}
                    {data.withdrawals.map(w => (
                      <tr key={w.id}>
                        <td style={{ ...s.td, color: '#4C566A' }}>{w.tarih}</td>
                        <td style={s.td}><Badge type="blue">{w.borsa || '—'}</Badge></td>
                        <td style={{ ...s.td, fontWeight: 500, color: '#ECEFF4' }}>{fmt(w.miktar, w.para)} {w.para}</td>
                        <td style={s.td}><Badge type="purple">{w.yontem}</Badge></td>
                        <td style={s.td}><DelBtn onClick={() => del('withdrawals', w.id)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Döviz Kurları */}
        {tab === 'doviz' && (
          <>
            <div style={s.card}>
              <div style={s.cardTitle}>— kur kaydı</div>
              <div style={s.threeCol}>
                <Field label="Tarih"><Input type="date" value={dForm.tarih} onChange={e => setDForm(f => ({ ...f, tarih: e.target.value }))} /></Field>
                <Field label="Parite">
                  <Select value={dForm.parite} onChange={e => setDForm(f => ({ ...f, parite: e.target.value }))}>
                    {['USD/TRY', 'EUR/TRY', 'EUR/USD', 'GBP/TRY', 'GBP/USD', 'XAU/USD'].map(p => <option key={p}>{p}</option>)}
                  </Select>
                </Field>
                <Field label="Oran"><Input type="number" step="0.0001" placeholder="0.0000" value={dForm.oran} onChange={e => setDForm(f => ({ ...f, oran: e.target.value }))} /></Field>
              </div>
              <button style={s.btn} onClick={addRate}>+ kaydet</button>
            </div>

            <div style={s.card}>
              <div style={s.cardTitle}>— kur geçmişi</div>
              <div style={s.tableWrap}>
                <table style={s.table}>
                  <thead>
                    <tr>{['Tarih', 'Parite', 'Oran', ''].map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {data.rates.length === 0 && <tr><td colSpan={4} style={s.td}><div style={s.empty}>// henüz kur kaydı yok</div></td></tr>}
                    {data.rates.map(r => (
                      <tr key={r.id}>
                        <td style={{ ...s.td, color: '#4C566A' }}>{r.tarih}</td>
                        <td style={{ ...s.td, color: '#88C0D0', fontWeight: 500 }}>{r.parite}</td>
                        <td style={{ ...s.td, color: '#EBCB8B' }}>{parseFloat(r.oran).toFixed(4)}</td>
                        <td style={s.td}><DelBtn onClick={() => del('rates', r.id)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>

      <footer style={{ borderTop: '1px solid #3B4252', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#3B4252' }}>forex.takip // localStorage</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#3B4252' }}>{new Date().toLocaleDateString('tr-TR')}</span>
      </footer>
    </div>
  )
}
