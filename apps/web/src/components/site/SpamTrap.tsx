import { useRef, type FormEvent } from 'react';

/**
 * A hidden field that people never see or fill, but form-filling bots do, plus the time
 * the form has been open. The server quietly drops messages that trip either check.
 */
export function useSpamTrap() {
  const openedAt = useRef(Date.now());

  const field = (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );

  function payload(e: FormEvent<HTMLFormElement>) {
    const trap = new FormData(e.currentTarget).get('website');
    return { website: typeof trap === 'string' ? trap : '', elapsedMs: Date.now() - openedAt.current };
  }

  return { field, payload };
}
