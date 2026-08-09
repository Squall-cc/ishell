import { createSignal } from "solid-js"
export const [buffer, setBuffer] = createSignal("")

export default () => {
  return <div style={{ "white-space": "pre-wrap" }}>{buffer()}</div>

};
let n = 0
export function updateBuffer(text: string) {
  if (n != 0) {
    setBuffer(buffer() + `
` + text)
  } else {
    setBuffer(text)
  }
  n = n+ 1

}