import { describe, expect, it } from 'vitest';
import { getWord } from '../vocabulary';
import { StageRun } from './run';
import type { Stage } from './stage';

const naming: Stage = {
  id: 'a1-1',
  cefr: 'A1',
  kind: 'name',
  title: 'Name everything in the living room',
  scene: { place: 'maison', section: 'salon' },
};
const writing: Stage = {
  id: 'a1-2',
  cefr: 'A1',
  kind: 'write',
  title: 'Talk about the cat',
  grammar: 'le présent',
  scene: { place: 'maison', section: 'salon' },
  lesson: { text: '', examples: [], sources: ['present'] },
  tasks: [
    { object: 'chat', en: 'We are asleep.', cue: 'dormir', answers: ['[Nous dormons|On dort].'], why: '', sources: ['present'] },
    { object: 'lampe', en: 'I see the lamp.', cue: 'voir', answers: ['Je vois la lampe.'], why: '', sources: ['present'] },
  ],
};

describe('StageRun', () => {
  it('asks for every object in the drawing once', () => {
    const run = new StageRun(naming);
    const asked = new Set<string>();
    while (run.current) {
      asked.add(run.current.object);
      expect(run.answer(getWord(run.current.object).name).grade).toBe('correct');
    }
    expect(asked.size).toBe(run.total);
    expect(asked).toContain('canape');
    expect(run.missedCount).toBe(0);
  });

  it('asks again until the answer is completely right', () => {
    const run = new StageRun(writing);
    expect(run.answer('On dort').grade).toBe('correct');
    expect(run.answer('Je vois le lampe').grade).toBe('almost');
    expect(run.current?.object).toBe('lampe');
    expect(run.answer('').grade).toBe('wrong');
    expect(run.answer('Je vois la lampe').grade).toBe('correct');
    expect(run.current).toBeUndefined();
    expect(run.missedCount).toBe(1);
  });

  it('puts what went wrong at the back of the queue', () => {
    const run = new StageRun(writing);
    run.answer('Nous dort');
    expect(run.current?.object).toBe('lampe');
    run.answer('Je vois la lampe.');
    expect(run.current?.object).toBe('chat');
  });

  it('continues where one left off', () => {
    const run = new StageRun(writing, ['We are asleep.', 'No longer in the stage.']);
    expect(run.solved).toEqual(new Set(['We are asleep.']));
    expect(run.current?.object).toBe('lampe');
  });

  it('lets one choose an object that has not been named', () => {
    const run = new StageRun(naming);
    expect(run.choose('television')).toBe(true);
    expect(run.current?.object).toBe('television');
    run.answer('la télé');
    expect(run.choose('television')).toBe(false);
  });
});
