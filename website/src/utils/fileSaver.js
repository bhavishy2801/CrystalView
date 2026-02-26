/**
 * File Saver Utilities
 * 
 * Provides cross-browser file saving functionality using the File System Access API
 * with fallback support for browsers that don't support it.
 */

/**
 * Downloads a blob by creating a temporary anchor element
 * @param {Blob} blob - The blob to download
 * @param {string} filename - The suggested filename
 */
export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

/**
 * Saves content as a CSV file with a "Save As" dialog
 * @param {string} csvContent - The CSV content to save
 * @param {string} suggestedName - The suggested filename (default: 'data.csv')
 * @returns {Promise<boolean>} - Returns true if saved successfully, false if cancelled
 */
export async function saveAsCSV(csvContent, suggestedName = 'data.csv') {
  const blob = new Blob([csvContent], { type: 'text/csv' })

  // Use File System Access API if available (Chromium/Electron)
  if (window.showSaveFilePicker) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName,
        types: [{
          description: 'CSV Files',
          accept: { 'text/csv': ['.csv'] }
        }]
      })
      const writable = await handle.createWritable()
      await writable.write(blob)
      await writable.close()
      return true
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Save failed:', err)
      }
      return false
    }
  }

  // Fallback for browsers without File System Access API
  downloadBlob(blob, suggestedName)
  return true
}

/**
 * Saves a canvas or blob as a PNG file with a "Save As" dialog
 * @param {Blob} pngBlob - The PNG blob to save
 * @param {string} suggestedName - The suggested filename (default: 'image.png')
 * @returns {Promise<boolean>} - Returns true if saved successfully, false if cancelled
 */
export async function saveAsPNG(pngBlob, suggestedName = 'image.png') {
  if (!pngBlob) return false

  // Use File System Access API if available (Chromium/Electron)
  if (window.showSaveFilePicker) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName,
        types: [{
          description: 'PNG Images',
          accept: { 'image/png': ['.png'] }
        }]
      })
      const writable = await handle.createWritable()
      await writable.write(pngBlob)
      await writable.close()
      return true
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Save failed:', err)
      }
      return false
    }
  }

  // Fallback for browsers without File System Access API
  downloadBlob(pngBlob, suggestedName)
  return true
}
