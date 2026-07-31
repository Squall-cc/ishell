import './style.css'
import { createSignal } from "solid-js"

const [buffer, setBuffer] = createSignal("")

export default () => {
  return <div>{buffer().toString()}</div>
};

export function updateBuffer(text: string) {
  setBuffer(buffer() + "\n" + text)
}