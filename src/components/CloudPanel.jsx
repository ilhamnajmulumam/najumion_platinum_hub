import { useState } from 'react';

const STATUS_TEXT = {
    idle: 'Not synced yet',
    syncing: 'Syncing…',
    synced: 'Up to date',
    offline: 'Offline — changes stay on this device',
    error: 'Sync error',
};

const inputClass =
    'h-9 w-full rounded-full border border-line bg-surface px-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus-visible:border-cobalt-bright';

/** Panel login + status sinkronisasi. */
export default function CloudPanel({ cloud }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    async function run(action) {
        setBusy(true);
        setError('');
        setInfo('');
        try {
            const result = await action();
            if (result?.needsConfirmation) {
                setInfo(
                    'Account created. Check your email to confirm it, then sign in.',
                );
            }
        } catch (e) {
            setError(e?.message ?? 'Something went wrong.');
        } finally {
            setBusy(false);
        }
    }

    const buttonClass =
        'inline-flex h-9 flex-1 items-center justify-center rounded-full border border-line-strong text-sm font-semibold text-fg transition-colors duration-150 ease-out hover:border-cobalt-bright hover:bg-cobalt/20 disabled:opacity-50';

    return (
        <div className="glass flex w-72 flex-col gap-3 rounded-2xl p-4 text-sm">
            <p className="font-semibold">Cloud sync</p>

            {!cloud.ready ? (
                <p className="text-fg-muted">Loading…</p>
            ) : cloud.user ? (
                <>
                    <p className="truncate text-fg-muted">
                        Signed in as{' '}
                        <span className="text-fg">{cloud.user.email}</span>
                    </p>
                    <p
                        className={
                            cloud.status === 'error'
                                ? 'text-danger'
                                : 'text-fg-muted'
                        }
                    >
                        {STATUS_TEXT[cloud.status]}
                        {cloud.status === 'error' && cloud.message
                            ? `: ${cloud.message}`
                            : ''}
                    </p>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={cloud.syncNow}
                            disabled={cloud.status === 'syncing'}
                            className={buttonClass}
                        >
                            Sync now
                        </button>
                        <button
                            type="button"
                            onClick={() => run(cloud.signOut)}
                            disabled={busy}
                            className={buttonClass}
                        >
                            Sign out
                        </button>
                    </div>
                </>
            ) : (
                <form
                    className="flex flex-col gap-2"
                    onSubmit={(e) => {
                        e.preventDefault();
                        run(() => cloud.signIn(email, password));
                    }}
                >
                    <input
                        type="email"
                        autoComplete="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClass}
                        required
                    />
                    <input
                        type="password"
                        autoComplete="current-password"
                        placeholder="Password (min. 6 characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={inputClass}
                        required
                        minLength={6}
                    />
                    {error && (
                        <p role="alert" className="text-xs text-danger">
                            {error}
                        </p>
                    )}
                    {info && <p className="text-xs text-fg-muted">{info}</p>}
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={busy}
                            className={buttonClass}
                        >
                            Sign in
                        </button>
                        <button
                            type="button"
                            disabled={busy || !email || password.length < 6}
                            onClick={() =>
                                run(() => cloud.signUp(email, password))
                            }
                            className={buttonClass}
                        >
                            Create account
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}
