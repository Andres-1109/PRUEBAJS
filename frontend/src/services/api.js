const urlDb = "http://localhost:3000"

export async function getItem(endpoint) {
  const res = await fetch(`${urlDb}/${endpoint}`);
  return res.json();
}

export async function deleteItem(endpoint, id) {
  await fetch(`${urlDb}/${endpoint}/${id}`, 
    { method: 'DELETE' });
}

export async function createItem(endpoint, item) {
  await fetch(`${urlDb}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
}

export async function updateItem(endpoint, id, item){
  const res = await fetch(`${urlDb}/${endpoint}/${id}`,{
    method : "PATCH",
    headers : {"Content-Type": "application/json"},
    body: JSON.stringify(item)
  })
  return res.json()
}