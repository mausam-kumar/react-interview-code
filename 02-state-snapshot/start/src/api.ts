// A fake server: it answers after 800 milliseconds.
export async function saveOrder() {
  await new Promise((resolve) => setTimeout(resolve, 800))
  console.log('order saved')
}
