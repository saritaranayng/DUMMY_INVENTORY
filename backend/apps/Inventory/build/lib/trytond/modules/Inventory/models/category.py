from trytond.model import ModelSQL, ModelView, fields
__all__=['InventoryCategory']

class InventoryCategory(ModelSQL, ModelView):
    __name__ = 'inventory.category'

    name = fields.Char('Category Name', required=True)
    description = fields.Text('Description')
