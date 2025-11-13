from trytond.model import ModelSQL, ModelView, fields
__all__=['InventoryItem']

class InventoryItem(ModelSQL, ModelView):
    __name__ = 'inventory.item'

    name = fields.Char('Item Name', required=True)
    code = fields.Char('Item Code', required=True)
    category = fields.Many2One('inventory.category', 'Category')
    quantity = fields.Integer('Quantity', required=True)
    price = fields.Numeric('Price', required=True, digits=(16, 2))
    description = fields.Text('Description')
    suppliers = fields.Many2Many(
        'inventory.item-inventory.supplier',  # link table
        'item', 'supplier', 'Suppliers'
    )
