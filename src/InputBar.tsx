import { createSignal } from "solid-js";
import { updateBuffer } from './Shell';

const [inputShell, setInputShell] = createSignal("");
let variables: string[] = [];

export default function InputBar() {
    async function outEval(code: string) {
        return await fetch("https://aspen/eval/" + encodeURIComponent(code)).then(async (res) => {
            const text = await res.text();
            if (!res.ok)
                throw new Error(text || "aspen eval failed");
            return (text ? JSON.parse(text) : undefined);
        });
    }

    const sh = async (e: string) => {
        let current: string[] = [];
        let parts: string[];
        if (e.includes(";")) {
            parts = e.split(";");
        } else {
            parts = [e];
        }

        for (const vari of parts) {
            // check for declarations
            if (vari.includes("let ") || vari.includes("const ") || vari.includes("var ")) {
                variables.push(vari);
            } else {
                current.push(vari);
            }
        }

        try {
            // filter empty items
            const varStr = variables.filter(Boolean).join(";");
            const curStr = current.filter(Boolean).join(";");
            let statement;
            if (varStr) {
                statement = `${varStr}; ${curStr}`;
            } else {
                statement = curStr;
            }

            // Await the asynchronous server evaluation
            const res = await outEval(statement);
            if (res !== undefined) {
                return res;
            } else {
                return "";
            }
        } catch (err: any) {
            return `Error: ${err.message}`;
        }
    };

    const handleKeyDown = async (e: any) => {
        if (e.key === "Enter") {
            const currentInput = inputShell();
            setInputShell("");

            const result = await sh(currentInput);
            if (result !== "") {
                updateBuffer(result);
            }
        }
    };

    return (
        <div id="bar">
            <input
                id="input"
                type="text"
                value={inputShell()}
                onInput={(e) => setInputShell(e.currentTarget.value)}
                onKeyDown={handleKeyDown}
            />
        </div>
    );
}