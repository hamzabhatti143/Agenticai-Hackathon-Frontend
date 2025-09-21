// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   const { message } = await req.json();

//   // Chainlit backend endpoint (localhost pe run hoga)
//   const response = await fetch("http://localhost:8000", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({ message })
//   });

//   const data = await response.json();
//   return NextResponse.json(data);
// }
// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   const { message } = await req.json();

//   try {
//     // Backend (FastAPI/Chainlit) ko hit karna
//     const response = await fetch("http://localhost:8000/api/messages", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ content: message }),
//     });

//     if (!response.ok) {
//       throw new Error(`Backend error: ${response.status}`);
//     }

//     const data = await response.json();

//     // ✅ Backend me agar response key return hota hai
//     return NextResponse.json({ reply: data.response || "No reply received" });
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   } catch (error: any) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { message } = await req.json();

  try {
    const response = await fetch("http://localhost:8000/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: message }),
    });

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }

    const data = await response.json();

    // ✅ backend se "response" aa raha hai, isko reply me forward karo
    return NextResponse.json({ reply: data.response || "No reply received" });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: "Unknown error" }, { status: 500 });
  }
}