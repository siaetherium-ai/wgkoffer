
class OfflineSyncManager {
  private queue: any[] = [];
  private isOnline: boolean = navigator.onLine;

  constructor() {
    window.addEventListener('online', () => this.handleOnline());
    window.addEventListener('offline', () => this.handleOffline());
  }

  private handleOnline() {
    this.isOnline = true;
    console.log('⚡ Connection restored. Syncing pending operations...');
    this.processQueue();
  }

  private handleOffline() {
    this.isOnline = false;
    console.log('🔌 Connection lost. Operations queued.');
  }

  public async queueOperation(action: () => Promise<any>) {
    if (this.isOnline) {
        try {
            return await action();
        } catch (e) {
            console.error('Operation failed, queuing for retry', e);
            this.queue.push(action);
        }
    } else {
        this.queue.push(action);
        return Promise.resolve({ queued: true });
    }
  }

  private async processQueue() {
    while (this.queue.length > 0) {
        const action = this.queue.shift();
        if (action) {
            try {
                await action();
            } catch (e) {
                console.error('Failed to sync operation:', e);
                // Optionally re-queue or discard
            }
        }
    }
  }
}

export const offlineManager = new OfflineSyncManager();
