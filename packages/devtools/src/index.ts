import { pluginRegistry } from "@animora/core";

export interface TimelineEvent {
  plugin: string;
  timestamp: number;
  phase: "start" | "frame" | "complete";
  progress?: number;
}

export class AnimoraDevtoolsBridge {
  private events: TimelineEvent[] = [];

  record(event: TimelineEvent): void {
    this.events.push(event);
  }

  getTimeline(): TimelineEvent[] {
    return [...this.events];
  }

  inspectPlugins(): string[] {
    return pluginRegistry.list().map((plugin) => plugin.name);
  }
}

export const devtoolsBridge = new AnimoraDevtoolsBridge();

