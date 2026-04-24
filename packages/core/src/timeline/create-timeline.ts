import { animate } from "../animation/animate";
import type { AnimationController, AnimationOptions, AnimationTarget, TimelineStep } from "../types";

export class AnimoraTimeline {
  private steps: TimelineStep[] = [];

  add(
    target: TimelineStep["target"],
    keyframes: AnimationTarget,
    options: AnimationOptions = {}
  ): AnimoraTimeline {
    this.steps.push({ target, keyframes, options });
    return this;
  }

  play(): AnimationController {
    const controllers: AnimationController[] = [];
    let cursor = 0;

    this.steps.forEach((step) => {
      const delay = (step.options?.delay ?? 0) + cursor;
      const duration = step.options?.duration ?? 0.4;
      controllers.push(animate(step.target, step.keyframes, { ...step.options, delay }));
      cursor += duration;
    });

    return {
      play() {
        controllers.forEach((controller) => controller.play());
      },
      pause() {
        controllers.forEach((controller) => controller.pause());
      },
      stop() {
        controllers.forEach((controller) => controller.stop());
      },
      finished: Promise.all(controllers.map((controller) => controller.finished)).then(() => undefined)
    };
  }
}

export function timeline(): AnimoraTimeline {
  return new AnimoraTimeline();
}

