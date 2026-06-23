import { useEffect, useState } from 'react'
import iconUrl from '../icons/icon-48.png'
import { ChevronDown, ChevronUp } from 'lucide-react'

const DEFAULT_Z_INDEX = 5

function sendRemoveToActiveTab() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const tabId = tabs[0]?.id
        if (tabId !== undefined) {
            chrome.tabs.sendMessage(tabId, { action: 'remove' })
        }
    })
}

export function Popup() {
    const [advancedOpen, setAdvancedOpen] = useState(false)
    const [zIndex, setZIndex] = useState<number | ''>(DEFAULT_Z_INDEX)

    // Load the persisted z-index once on mount.
    useEffect(() => {
        chrome.storage.sync.get('zIndex').then((data) => {
            setZIndex(data.zIndex ?? DEFAULT_Z_INDEX)
        })
    }, [])

    function handleZIndexChange(value: string) {
        const next = value === '' ? '' : Number(value)
        setZIndex(next)
        if (next !== '') {
            chrome.storage.sync.set({ zIndex: next })
        }
    }

    return (
        <div className="app">
            <header className="header">
                <img
                    className="logo"
                    src={iconUrl}
                    alt=""
                    width={28}
                    height={28}
                />
                <div className="header-text">
                    <h1 className="title">Blocker Remover</h1>
                    <p className="subtitle">Clear overlays blocking the page</p>
                </div>
            </header>

            <button className="remove-button" onClick={sendRemoveToActiveTab}>
                Remove blockers
            </button>
            <p className="hint">
                Shortcut <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>X</kbd>
            </p>

            <section className="advanced">
                <button
                    className="advanced-toggle"
                    aria-expanded={advancedOpen}
                    onClick={() => setAdvancedOpen((open) => !open)}
                >
                    <span>Advanced settings</span>
                    {advancedOpen ? <ChevronDown /> : <ChevronUp />}
                </button>

                {advancedOpen && (
                    <div className="advanced-content">
                        <label className="setting" htmlFor="z-index-input">
                            <span className="setting-label">
                                Minimum z-index
                            </span>
                            <input
                                id="z-index-input"
                                className="setting-input"
                                type="number"
                                value={zIndex}
                                onChange={(e) =>
                                    handleZIndexChange(e.target.value)
                                }
                            />
                        </label>
                        <p className="setting-help">
                            Only elements at or above this stacking level are
                            treated as blockers.
                        </p>
                    </div>
                )}
            </section>
        </div>
    )
}
