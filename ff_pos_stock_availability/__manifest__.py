# -*- coding: utf-8 -*-
{
    "name": "POS Order Line Stock Availability",
    "version": "20.0.1.0.0",
    "category": "Sales/Point of Sale",
    "summary": "Show available stock for the selected POS order line",
    "description": """
Shows the live free quantity for the selected storable product in the POS order.
The quantity is retrieved through Odoo's standard POS product information method
and follows the warehouse configured on the active POS operation type.
    """,
    "author": "Flous Flow",
    "maintainer": "Flous Flow",
    "license": "LGPL-3",
    "depends": ["point_of_sale", "pos_stock"],
    "assets": {
        "point_of_sale._assets_pos": [
            "ff_pos_stock_availability/static/src/app/orderline_stock_availability.js",
            "ff_pos_stock_availability/static/src/app/orderline_stock_availability.xml",
        ],
    },
    "installable": True,
    "application": False,
}
