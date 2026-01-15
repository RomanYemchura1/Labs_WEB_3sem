from flask import Flask, request, jsonify
from flask_cors import CORS
import uuid

app = Flask(__name__)
CORS(app)

items = {}

items['a4b8c2d6'] = {
    'id': 'a4b8c2d6',
    'car': 'MAN TGX',
    'category': 'Truck',
    'capacity': 20000,
    'year': 2015,
    'number': 'ABC123',
    'price': 2400,
    'description': 'Reliable MAN TGX, manufactured in 2015. This model is designed for a load capacity of up to 20,000 kg. Perfect for long-distance heavy cargo transportation. Serial number: ABC123.',
    'fullDescription': 'The MAN TGX is a flagship heavy-duty truck designed for maximum efficiency and driver comfort. With its powerful engine and advanced safety features, it excels in long-haul operations. This 2015 model has been well-maintained and is ready for demanding logistics tasks.'
}

items['b7e3f9g1'] = {
    'id': 'b7e3f9g1',
    'car': 'CAT 320',
    'category': 'Excavator',
    'capacity': 10000,
    'year': 2018,
    'number': 'XYZ456',
    'price': 1200,
    'description': 'Reliable CAT 320, manufactured in 2018. This model is designed for a load capacity of up to 10,000 kg. Ideal for construction and excavation work. Serial number: XYZ456.',
    'fullDescription': 'Caterpillar 320 excavator is a versatile machine perfect for construction sites. With its hydraulic system and robust build, it handles tough excavation tasks with ease. This 2018 model comes with low operating hours and excellent condition.'
}

items['c9d1e5f2'] = {
    'id': 'c9d1e5f2',
    'car': 'Mercedes-Benz Actros',
    'category': 'Truck',
    'capacity': 30000,
    'year': 2020,
    'number': 'LMN789',
    'price': 3600,
    'description': 'Reliable Mercedes-Benz Actros, manufactured in 2020. This model is designed for a load capacity of up to 30,000 kg. Premium heavy-duty transportation. Serial number: LMN789.',
    'fullDescription': 'Mercedes-Benz Actros represents the pinnacle of truck engineering. This 2020 model features cutting-edge technology, exceptional fuel efficiency, and unmatched reliability for professional logistics operations.'
}

items['d1f5e9h3'] = {
    'id': 'd1f5e9h3',
    'car': 'Pickup X',
    'category': 'Pickup',
    'capacity': 5000,
    'year': 2023,
    'number': 'PQR321',
    'price': 600,
    'description': 'Reliable Pickup X, manufactured in 2023. This model is designed for a load capacity of up to 5,000 kg. Perfect for light cargo and utility work. Serial number: PQR321.',
    'fullDescription': 'Modern Pickup X combines versatility with power. Ideal for both urban delivery and off-road tasks. This 2023 model is brand new with all the latest safety and comfort features.'
}

items['e2g6f0i4'] = {
    'id': 'e2g6f0i4',
    'car': 'Bus 7',
    'category': 'Bus',
    'capacity': 8000,
    'year': 2017,
    'number': 'BUS007',
    'price': 960,
    'description': 'Reliable Bus 7, manufactured in 2017. This model is designed for a load capacity of up to 8,000 kg. Comfortable passenger transportation. Serial number: BUS007.',
    'fullDescription': 'Bus 7 is a spacious passenger bus designed for comfortable intercity travel. With modern amenities and safety features, it ensures a pleasant journey for all passengers.'
}

items['f3h7g1j5'] = {
    'id': 'f3h7g1j5',
    'car': 'Trailer Z',
    'category': 'Trailer',
    'capacity': 45000,
    'year': 2021,
    'number': 'TRL444',
    'price': 5400,
    'description': 'Reliable Trailer Z, manufactured in 2021. This model is designed for a load capacity of up to 45,000 kg. Heavy-duty cargo trailer. Serial number: TRL444.',
    'fullDescription': 'Trailer Z is engineered for maximum payload capacity. Perfect for industrial transportation needs, this 2021 model features reinforced construction and advanced braking systems.'
}

items['g4i8h2k6'] = {
    'id': 'g4i8h2k6',
    'car': 'Sedan S',
    'category': 'Car',
    'capacity': 500,
    'year': 2024,
    'number': 'ASD987',
    'price': 60,
    'description': 'Reliable Sedan S, manufactured in 2024. This model is designed for a load capacity of up to 500 kg. Compact urban transportation. Serial number: ASD987.',
    'fullDescription': 'Sedan S is a brand new 2024 model perfect for city driving. Fuel-efficient and comfortable, it\'s ideal for daily commuting and light cargo transport.'
}

items['h5j9i3l7'] = {
    'id': 'h5j9i3l7',
    'car': 'MiniVan M',
    'category': 'Van',
    'capacity': 1500,
    'year': 2019,
    'number': 'MNV654',
    'price': 180,
    'description': 'Reliable MiniVan M, manufactured in 2019. This model is designed for a load capacity of up to 1,500 kg. Versatile cargo van. Serial number: MNV654.',
    'fullDescription': 'MiniVan M offers the perfect balance between cargo space and maneuverability. This 2019 model is ideal for urban deliveries and small business operations.'
}

items['i6k0j4m8'] = {
    'id': 'i6k0j4m8',
    'car': 'Delivery D',
    'category': 'Van',
    'capacity': 6000,
    'year': 2022,
    'number': 'DEL333',
    'price': 720,
    'description': 'Reliable Delivery D, manufactured in 2022. This model is designed for a load capacity of up to 6,000 kg. Professional delivery van. Serial number: DEL333.',
    'fullDescription': 'Delivery D is specifically designed for logistics companies. With its large cargo area and efficient engine, this 2022 model ensures timely deliveries every time.'
}

items['j7l1k5n9'] = {
    'id': 'j7l1k5n9',
    'car': 'Fire Engine',
    'category': 'Special',
    'capacity': 12000,
    'year': 2016,
    'number': 'FIR112',
    'price': 1440,
    'description': 'Reliable Fire Engine, manufactured in 2016. This model is designed for a load capacity of up to 12,000 kg. Emergency response vehicle. Serial number: FIR112.',
    'fullDescription': 'This Fire Engine is a professional emergency response vehicle equipped with all necessary firefighting equipment. The 2016 model has been regularly serviced and is in excellent working condition.'
}


@app.route('/api/items', methods=['GET'])
def get_all_items():
    result = list(items.values())

    search_query = request.args.get('search', '').lower()
    if search_query:
        result = [
            item for item in result
            if search_query in item['car'].lower() or
               search_query in item['number'].lower() or
               search_query in item.get('category', '').lower() or
               search_query in str(item['year']) or
               search_query in str(item['capacity']) or
               search_query in str(item.get('price', ''))
        ]

    sort_by = request.args.get('sortBy', None)
    sort_order = request.args.get('sortOrder', 'asc')

    if sort_by and sort_by in ['car', 'capacity', 'year', 'number', 'price', 'category']:
        reverse = (sort_order == 'desc')

        if sort_by in ['capacity', 'year', 'price']:
            result.sort(key=lambda x: x.get(sort_by, 0), reverse=reverse)
        else:
            result.sort(key=lambda x: x.get(sort_by, '').lower() if isinstance(x.get(sort_by), str) else x.get(sort_by, ''),
                        reverse=reverse)

    return jsonify(result)


@app.route('/api/items/search', methods=['GET'])
def search_items():
    query = request.args.get('q', '').lower()

    if not query:
        return jsonify(list(items.values()))

    results = [
        item for item in items.values()
        if query in item['car'].lower() or
           query in item['number'].lower() or
           query in item.get('category', '').lower() or
           query in str(item['year']) or
           query in str(item['capacity']) or
           query in str(item.get('price', ''))
    ]

    return jsonify(results)


@app.route('/api/items/<string:item_id>', methods=['GET'])
def get_item_by_id(item_id):
    item = items.get(item_id)
    if item:
        return jsonify(item), 200
    return jsonify({"message": "Елемент не знайдено"}), 404


@app.route('/api/items', methods=['POST'])
def create_item():
    data = request.get_json()
    new_id = str(uuid.uuid4())

    new_item = {
        'id': new_id,
        'car': data.get('car'),
        'category': data.get('category', ''),
        'capacity': data.get('capacity'),
        'year': data.get('year'),
        'number': data.get('number'),
        'price': data.get('price', 0),
        'description': data.get('description', ''),
        'fullDescription': data.get('fullDescription', '')
    }
    items[new_id] = new_item

    return jsonify(new_item), 201


@app.route('/api/items/<string:item_id>', methods=['PUT'])
def update_item(item_id):
    item = items.get(item_id)
    if not item:
        return jsonify({"message": "Елемент не знайдено"}), 404

    data = request.get_json()

    if 'car' in data:
        item['car'] = data['car']
    if 'category' in data:
        item['category'] = data['category']
    if 'capacity' in data:
        item['capacity'] = data['capacity']
    if 'year' in data:
        item['year'] = data['year']
    if 'number' in data:
        item['number'] = data['number']
    if 'price' in data:
        item['price'] = data['price']
    if 'description' in data:
        item['description'] = data['description']
    if 'fullDescription' in data:
        item['fullDescription'] = data['fullDescription']

    items[item_id] = item

    return jsonify(item), 200


@app.route('/api/items/<string:item_id>', methods=['DELETE'])
def delete_item(item_id):
    if item_id in items:
        del items[item_id]
        return '', 204
    return jsonify({"message": "Елемент не знайдено"}), 404


if __name__ == '__main__':
    print("✓ Сервер запущено на http://127.0.0.1:5000")
    print("✓ API доступне на http://127.0.0.1:5000/api/items")
    print("✓ Пошук: /api/items?search=текст")
    print("✓ Сортування: /api/items?sortBy=car&sortOrder=asc")
    print("✓ Готово до роботи!")
    app.run(debug=True, port=5000)
