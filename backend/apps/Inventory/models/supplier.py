from trytond.model import ModelSQL, ModelView, fields
__all__=['InventorySupplier']

class InventorySupplier(ModelSQL, ModelView):
    __name__ = 'inventory.supplier'

    name = fields.Char('Supplier Name', required=True)
    email = fields.Char('Email')
    phone = fields.Char('Phone')
    address = fields.Text('Address')
    items = fields.Many2Many('inventory.item-inventory.supplier', 'supplier', 'item', 'Items')
