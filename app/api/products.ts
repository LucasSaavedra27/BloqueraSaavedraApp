import { createClient } from '@/lib/supabase-client';
import { NextResponse } from 'next/server';

const supabase = createClient();

// Obtener todos los productos
export async function GET() {
  const { data, error } = await supabase.from('productos').select('*');

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// Crear un nuevo producto
export async function POST(req: Request) {
  const body = await req.json();
  const { nombre, descripcion, precio } = body;

  const { data, error } = await supabase.from('productos').insert({
    nombre,
    descripcion,
    precio,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}

// Actualizar un producto existente
export async function PUT(req: Request) {
  const body = await req.json();
  const { id, nombre, descripcion, precio } = body;

  const { data, error } = await supabase
    .from('productos')
    .update({ nombre, descripcion, precio })
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// Eliminar un producto
export async function DELETE(req: Request) {
  const { id } = await req.json();

  const { data, error } = await supabase.from('productos').delete().eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
