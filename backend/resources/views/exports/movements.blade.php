<table>
    <thead style="background-color:#f3f3f3;font-weight:bold;">
        <tr>
            <th>Producto</th>
            <th>Tipo</th>
            <th>Cantidad</th>
            <th>Motivo</th>
            <th>Fecha</th>
        </tr>
    </thead>
    <tbody>
        @foreach($movements as $m)
            <tr>
                <td>{{ $m->product->nombre }}</td>
                <td>{{ ucfirst($m->tipo) }}</td>
                <td>{{ $m->cantidad }}</td>
                <td>{{ $m->motivo }}</td>
                <td>{{ $m->fecha->format('Y-m-d H:i') }}</td>
            </tr>
        @endforeach
    </tbody>
</table>
