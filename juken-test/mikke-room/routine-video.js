"use strict";

const routineVideos = (() => {
  function open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("juken-test.mikke-routine-videos", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("videos");
      request.onsuccess = () => resolve(request?.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function access(mode, operation) {
    const db = await open();
    try {
      return await new Promise((resolve, reject) => {
        const transaction = db.transaction("videos", mode);
        const request = operation(transaction.objectStore("videos"));
        transaction.oncomplete = () => resolve(request?.result);
        transaction.onabort = () => reject(transaction.error);
      });
    } finally {
      db.close();
    }
  }

  return {
    get: id => access("readonly", store => store.get(id)),
    putFiles: files => access("readwrite", store => {
      for (const { id, file } of files) store.put(file, id);
    }),
    remove: id => access("readwrite", store => store.delete(id)),
    accepts: file => file.size > 0 && (file.type.startsWith("video/") || /\.(mp4|mov|m4v|webm)$/i.test(file.name)),
  };
})();
