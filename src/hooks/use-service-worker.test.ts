import { renderHook } from '@testing-library/react'
import { registerSW } from 'virtual:pwa-register'
import { useServiceWorker } from './use-service-worker'

vi.mock(import('virtual:pwa-register'), () => ({ registerSW: vi.fn<typeof registerSW>() }))

describe('useServiceWorker', () => {
  it('useServiceWorker A does nothing in dev mode', () => {
    vi.mocked(registerSW).mockReset()
    renderHook(() => useServiceWorker(vi.fn<() => void>(), false))
    expect(registerSW).not.toHaveBeenCalled()
  })

  it('useServiceWorker B registers the worker, an update waiting is offered and accepting it reloads on the new version', () => {
    const update = vi.fn<(reload?: boolean) => Promise<void>>().mockResolvedValue(undefined)
    vi.mocked(registerSW).mockReset().mockReturnValue(update)
    const onUpdate = vi.fn<(apply: () => void) => void>()
    renderHook(() => useServiceWorker(onUpdate, true))
    expect(registerSW).toHaveBeenCalledOnce()
    expect(onUpdate).not.toHaveBeenCalled()
    vi.mocked(registerSW).mock.calls[0]?.[0]?.onNeedRefresh?.()
    expect(onUpdate).toHaveBeenCalledOnce()
    expect(update).not.toHaveBeenCalled()
    onUpdate.mock.calls[0]?.[0]()
    expect(update).toHaveBeenCalledExactlyOnceWith(true)
  })
})
