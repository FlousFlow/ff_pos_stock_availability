import { Component, onWillStart, t, useProps } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/hooks/pos_hook";
import { Orderline } from "@point_of_sale/app/components/orderline/orderline";
import { useTrackedAsync } from "@point_of_sale/app/hooks/hooks";
import { patch } from "@web/core/utils/patch";

export class PosOrderlineStockAvailability extends Component {
    static template = "ff_pos_stock_availability.OrderlineStockAvailability";

    props = useProps({ line: t.object() });

    setup() {
        this.pos = usePos();
        this.stockInfo = useTrackedAsync(
            (productTemplate, product) => this.pos.getProductInfo(productTemplate, 1, 0, product),
            { keepLast: true }
        );

        onWillStart(async () => {
            const product = this.props.line.product_id;
            await this.stockInfo.call(product.product_tmpl_id, product);
        });
    }

    get warehouseStock() {
        return this.stockInfo.result?.productInfo?.warehouses?.[0];
    }
}

patch(Orderline, {
    components: {
        ...Orderline.components,
        PosOrderlineStockAvailability,
    },
});
