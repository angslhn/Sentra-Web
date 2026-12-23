import { Link } from 'react-router-dom'

import { formatRelativeTime } from '@/helpers/format'

import type { ReactElement } from 'react'
import type { Device } from '@/@types/api'

/** Kartu ringkas satu perangkat di dashboard. */
const DeviceCard = ({ device }: { device: Device }): ReactElement => {
  const isOnline = device.is_active && device.online
  const statusLabel = !device.is_active ? 'Nonaktif' : device.online ? 'Online' : 'Offline'
  const statusClass = !device.is_active
    ? 'is-inactive'
    : device.online
      ? 'is-online'
      : 'is-offline'

  return (
    <Link to={`/perangkat/${device.device_id}`} className={`device-card ${statusClass}`}>
      <div className="device-card-head">
        <span className="device-name">{device.name}</span>
        <span className={`device-status ${statusClass}`}>
          <span className={`dot ${isOnline ? 'dot-online' : 'dot-offline'}`} aria-hidden="true" />
          {statusLabel}
        </span>
      </div>

      <p className="device-meta">{device.zone_name ?? 'Tanpa zona'}</p>

      <dl className="device-facts">
        <div>
          <dt>Status</dt>
          <dd>{device.is_active ? (device.online ? 'Online' : 'Offline') : 'Nonaktif'}</dd>
        </div>
        <div>
          <dt>Terakhir terlihat</dt>
          <dd>{formatRelativeTime(device.last_seen_at)}</dd>
        </div>
        <div>
          <dt>Paket terakhir</dt>
          <dd className="mono">#{device.last_seq}</dd>
        </div>
      </dl>

      <span className="device-foot">Buka kontrol →</span>
    </Link>
  )
}

export default DeviceCard
