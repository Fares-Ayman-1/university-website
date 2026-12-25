/**
 * The worked numbers of robotics lecture 5 (Actuators): DC motor torque and power, gear
 * ratios and gear phases, stepper step angles, PWM duty cycles and servo pulse widths. Pure
 * and client-safe; the walkthrough facts computed here are checked by the page's `expect`.
 *
 * Sources: book Ch 7 (pp. 142–164) and the lecture 5 slides.
 */

/** Round to `dp` decimal places (as a number). */
export const round = (x: number, dp = 2) => Math.round(x * 10 ** dp) / 10 ** dp;

/* ---------- DC motor ---------- */

/** τm = Kt · i */
export const torque = (kt: number, amps: number) => kt * amps;
/** rev/min → rad/s */
export const radPerSec = (rpm: number) => (rpm * 2 * Math.PI) / 60;
/** P = τ · ω */
export const power = (tau: number, omega: number) => tau * omega;

/** Book Example 7.1 (p. 145). */
export const DC = { kt: 0.045, amps: 6, rpm: 3000 } as const;
const tau = torque(DC.kt, DC.amps);

/* ---------- Gears ---------- */

/** Speed reduction of a train n:1. Idlers cancel, so only the first and last gears count. */
export const reduction = (teeth: readonly number[]) => teeth.slice(1).reduce((n, t, i) => n * (t / teeth[i]), 1);
/** The gear train on slide 22: driver, three idlers, driven gear. */
export const TRAIN = [8, 24, 40, 8, 24] as const;
/** The pair of book Example 7.2 (p. 148). */
export const PAIR = [20, 60] as const;

/**
 * Angle (degrees) of each gear of a train laid out left to right, when the first is turned
 * to `first`: neighbours turn opposite ways at the inverse ratio of their teeth, and each is
 * offset by half a tooth so that a tooth always meets a gap.
 */
export function gearAngles(teeth: readonly number[], first: number): number[] {
  const out = [first];
  for (let i = 1; i < teeth.length; i++) {
    const before = 360 / teeth[i - 1];
    const own = 360 / teeth[i];
    out.push(180 + own * (0.5 - out[i - 1] / before));
  }
  return out;
}

/** Example 7.2 (b): a 3600 rev/min, 0.1 N·m motor and a joint that turns at 30 rev/min. */
export const JOINT = { motorRpm: 3600, jointRpm: 30, motorTorque: 0.1, efficiency: 0.8, needs: 9 } as const;
const jointRatio = JOINT.motorRpm / JOINT.jointRpm;

/* ---------- Stepper ---------- */

export const stepsPerTurn = (stepAngle: number) => 360 / stepAngle;
/** Slide 28: a 25-tooth disc stepped by four electromagnets. */
export const TOOTHED = { teeth: 25, coils: 4 } as const;
const toothedSteps = TOOTHED.teeth * TOOTHED.coils;

/* ---------- PWM and the servo pulse ---------- */

/** Effective voltage = duty cycle × supply. */
export const effective = (duty: number, supply: number) => duty * supply;
export const SUPPLY = 9;
/** Book Example 7.3 (p. 154): 12 V supply, 7.5 V wanted, switched at 20 kHz. */
export const PWM = { supply: 12, want: 7.5, khz: 20 } as const;
const duty = PWM.want / PWM.supply;
const periodUs = 1000 / PWM.khz;

/** Book p. 154: a pulse of about 1 to 2 ms, 1.5 ms at the centre of travel. 0 → one end, 1 → the other. */
export const servoTravel = (ms: number) => ms - 1;

export const DC_FACTS = { torque: round(tau), omega: round(radPerSec(DC.rpm), 0), power: round(power(tau, radPerSec(DC.rpm)), 1) } as const;
export const GEAR_FACTS = {
  pair: PAIR[1] / PAIR[0],
  train: round(reduction(TRAIN)),
  joint: jointRatio,
  jointTorque: round(JOINT.motorTorque * jointRatio * JOINT.efficiency, 1),
  threeStages: 5 ** 3,
  threeEff: Math.round(0.9 ** 3 * 100),
} as const;
export const STEP_FACTS = { simple: stepsPerTurn(90), toothed: toothedSteps, toothedAngle: round(360 / toothedSteps, 1), industrial: stepsPerTurn(1.8) } as const;
export const PWM_FACTS = {
  v10: round(effective(0.1, SUPPLY), 1),
  v50: round(effective(0.5, SUPPLY), 1),
  v90: round(effective(0.9, SUPPLY), 1),
  duty: round(duty * 100, 1),
  period: periodUs,
  on: round(duty * periodUs),
} as const;
