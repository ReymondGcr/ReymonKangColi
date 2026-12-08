
import { generateWAMessageFromContent } from '../Utils/index.js';
import * as WAProto from '../../WAProto/index.js';

const proto = WAProto.proto || WAProto.default?.proto || WAProto.default || WAProto;

// ==========================================
// RESOLVE SOCKET
// ==========================================

const resolveSock = (s) => {
    if (s && typeof s.sendMessage === 'function') {
        return s;
    }

    const globals = [
        globalThis.sock,
        globalThis.client,
        globalThis.Gren,
        globalThis.conn
    ];

    for (const g of globals) {
        if (g && typeof g.sendMessage === 'function') {
            return g;
        }
    }

    return null;
};

// ==========================================
// VIEW ONCE FIX
// ==========================================

export class ViewOnceFix {
    constructor(sock, jid) {
        this.sock = resolveSock(sock);
        this.jid = jid;
    }

    async sendImage(url, caption = '') {
        if (!this.sock) {
            throw new Error('Socket tidak ditemukan');
        }

        if (!url) {
            throw new Error('URL gambar tidak boleh kosong');
        }

        return await this.sock.sendMessage(this.jid, {
            image: { url },
            caption,
            viewOnce: true
        });
    }
}

// ==========================================
// EPHEMERAL FIX
// ==========================================

export class EphemeralFix {
    constructor(sock, jid) {
        this.sock = resolveSock(sock);
        this.jid = jid;
        this.text = '';
        this.duration = 86400;
    }

    setText(text) {
        this.text = text;
        return this;
    }

    setDuration(seconds) {
        this.duration = seconds;
        return this;
    }

    async send() {
        if (!this.sock) {
            throw new Error('Socket tidak ditemukan');
        }

        return await this.sock.sendMessage(
            this.jid,
            {
                text: this.text
            },
            {
                ephemeralExpiration: this.duration
            }
        );
    }
}

// ==========================================
// POLL FIX
// ==========================================

export class PollFix {
    constructor(sock, jid) {
        this.sock = resolveSock(sock);
        this.jid = jid;
        this.name = '';
        this.options = [];
        this.selectableCount = 1;
    }

    setName(name) {
        this.name = name;
        return this;
    }

    addOption(opt) {
        this.options.push(opt);
        return this;
    }

    setSelectableCount(count) {
        this.selectableCount = count;
        return this;
    }

    async send() {
        if (!this.sock) {
            throw new Error('Socket tidak ditemukan');
        }

        if (!this.name || this.options.length < 2) {
            throw new Error('Minimal 2 opsi');
        }

        if (
            !Number.isInteger(this.selectableCount) ||
            this.selectableCount < 1 ||
            this.selectableCount > this.options.length
        ) {
            throw new Error('Jumlah pilihan tidak valid');
        }

        return await this.sock.sendMessage(this.jid, {
            poll: {
                name: this.name,
                values: this.options,
                selectableCount: this.selectableCount
            }
        });
    }
}

// ==========================================
// BUTTONS V2 FIX
// ==========================================

export class ButtonsV2Fix {
    constructor(sock, jid) {
        this.sock = resolveSock(sock);
        this.jid = jid;
        this.text = '';
        this.footer = '';
        this.buttons = [];
    }

    setText(text) {
        this.text = text;
        return this;
    }

    setFooter(footer) {
        this.footer = footer;
        return this;
    }

    addQuickReply(displayText, id) {
        this.buttons.push({
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({
                display_text: displayText,
                id: id
            })
        });

        return this;
    }

    addUrlButton(displayText, url) {
        this.buttons.push({
            name: 'cta_url',
            buttonParamsJson: JSON.stringify({
                display_text: displayText,
                url: url
            })
        });

        return this;
    }

    async send() {
        if (!this.sock) {
            throw new Error('Socket tidak ditemukan');
        }

        if (this.buttons.length === 0) {
            throw new Error('Minimal 1 tombol');
        }

        if (!proto?.Message?.InteractiveMessage?.create) {
            throw new Error(
                'InteractiveMessage tidak tersedia di WAProto'
            );
        }

        if (typeof this.sock.relayMessage !== 'function') {
            throw new Error('Socket tidak mendukung relayMessage');
        }

        const interactive = proto.Message.InteractiveMessage.create({
            body: {
                text: this.text
            },
            footer: {
                text: this.footer
            },
            nativeFlowMessage: {
                buttons: this.buttons,
                messageParamsJson: ''
            }
        });

        const msg = generateWAMessageFromContent(
            this.jid,
            {
                viewOnceMessage: {
                    message: {
                        messageContextInfo: {
                            deviceListMetadataVersion: 2,
                            deviceListMetadata: {}
                        },
                        interactiveMessage: interactive
                    }
                }
            },
            {
                userJid: this.sock.user?.id || this.jid
            }
        );

        return await this.sock.relayMessage(
            this.jid,
            msg.message,
            {
                messageId: msg.key.id
            }
        );
    }
}
