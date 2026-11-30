# POS Order Line Stock Availability

Displays the available stock quantity and unit of measure beneath the product
name of the currently selected POS order line.

The addon reuses Odoo 20's `product.template.get_product_info_pos` flow from
`pos_stock`. It does not alter stock reservations, sale quantities, picking
creation, or stock valuation. Only storable products are queried. The value is
refreshed when a different order line is selected.

## Installation

Install `ff_pos_stock_availability` in the Apps menu or upgrade it with the
standard Odoo module update command. The standard `pos_stock` addon is required.

## Notes

The displayed number is the free quantity reported by the warehouse linked to
the POS operation type. It reflects the server's current stock data and does
not reserve stock for the unsaved POS order.
