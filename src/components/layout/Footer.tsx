import React from 'react'

interface Message {
    message: string
}

export default function Footer({message}: Message) {
    return (
        <div className="mt-16 border-t border-border pt-6">
            <p className="font-mono text-xs text-muted">
                {message}
            </p>
        </div>
    )
}

