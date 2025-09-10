const KEY = 'parcial_images_v1'
export function loadImages(){ try{ const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : [] } catch { return [] } }
export function saveImages(images){ localStorage.setItem(KEY, JSON.stringify(images)) }
export function clearImages(){ localStorage.removeItem(KEY) }
