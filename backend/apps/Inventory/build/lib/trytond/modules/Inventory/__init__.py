# This file is part of Tryton.  The COPYRIGHT file at the top level of
# this repository contains the full copyright notices and license terms.

from trytond.pool import Pool
from .models.item import InventoryItem
from .models.category import InventoryCategory
from .models.supplier import InventorySupplier

__all__ = ['register']


def register():
    Pool.register(
        InventorySupplier,
        InventoryCategory,
        InventoryItem,
        module='Inventory', type_='model')
    Pool.register(
        module='Inventory', type_='wizard')
    Pool.register(
        module='Inventory', type_='report')
