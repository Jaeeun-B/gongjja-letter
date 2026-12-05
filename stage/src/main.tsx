// Mounts the Stageshow demos into any static page of the site.
// <div data-stageshow="reader"></div> → the 2026 문집 reader demo.
import { createRoot } from 'react-dom/client'
import Reader from './reader/Reader'

const SCENES: Record<string, () => JSX.Element> = {
  reader: () => <Reader />,
}

function mount() {
  document.querySelectorAll<HTMLElement>('[data-stageshow]').forEach((host) => {
    const scene = SCENES[host.dataset.stageshow ?? '']
    if (!scene || host.dataset.mounted) return
    host.dataset.mounted = '1'
    createRoot(host).render(scene())
  })
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount)
else mount()
