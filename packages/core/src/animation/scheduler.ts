type FrameCallback = (time: number) => void;

class Scheduler {
  private subscribers = new Set<FrameCallback>();
  private rafId = 0;

  add(callback: FrameCallback): () => void {
    this.subscribers.add(callback);
    this.start();
    return () => {
      this.subscribers.delete(callback);
      if (!this.subscribers.size) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    };
  }

  private start(): void {
    if (this.rafId) {
      return;
    }

    const loop = (time: number) => {
      this.subscribers.forEach((subscriber) => subscriber(time));
      if (this.subscribers.size) {
        this.rafId = requestAnimationFrame(loop);
      } else {
        this.rafId = 0;
      }
    };

    this.rafId = requestAnimationFrame(loop);
  }
}

export const scheduler = new Scheduler();

