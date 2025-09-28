"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");

  const fetchItems = async () => {
    const res = await fetch("/api/items");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async () => {
    if (!name) return;
    await fetch("/api/items", {
      method: "POST",
      body: JSON.stringify({ name }),
    });
    setName("");
    fetchItems();
  };

  const updateItem = async (id: number) => {
    const newName = prompt("New name:");
    if (!newName) return;
    await fetch("/api/items", {
      method: "PUT",
      body: JSON.stringify({ id, name: newName }),
    });
    fetchItems();
  };

  const deleteItem = async (id: number) => {
    await fetch("/api/items", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    fetchItems();
  };
  return (
    <div className="text-center mt-12 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">wtf_is_devops?</h1>
      <div className="mb-4">
        <input
          className="border px-2 py-1 mr-2"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Item name"
        />
        <button className="bg-blue-500 text-white px-3 py-1" onClick={addItem}>
          Add Item
        </button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.id} className="mb-2">
            {item.name}{" "}
            <button
              className="text-green-500 mr-2"
              onClick={() => updateItem(item.id)}
            >
              Edit
            </button>
            <button
              className="text-red-500"
              onClick={() => deleteItem(item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <img
        className=""
        src="https://s3.r29static.com/bin/entry/b3e/430x516,85/1621855/image.webp"
        alt=""
      />
    </div>
  );
}
