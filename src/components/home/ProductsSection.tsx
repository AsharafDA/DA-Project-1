import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { enterpriseProducts } from "@/data/products";

const ProductsSection = () => {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold text-primary">
              Our Products
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Solutions Crafted for <span className="gradient-text">Growth</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-semibold">
            From streamlining daily operations to unlocking data-driven
            insights, our products are crafted to drive growth, boost
            efficiency, and simplify the way you work.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {enterpriseProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className=" h-full bg-gradient-to-br from-muted/50 to-muted rounded-3xl border border-border/50 overflow-hidden hover:shadow-xl transition-all duration-300">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.heroImage}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-2 bg-primary text-primary-foreground rounded-full text-xs font-bold">
                      {product.fullName}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-display font-bold mb-1">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 font-bold">
                    {product.fullName}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-semibold">
                    {product.description}
                  </p>

                  {/* Tags */}
                  {/* <div className="flex flex-wrap gap-2 mb-6">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-background rounded-full text-xs font-medium text-muted-foreground border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div> */}

                  {/* Link */}
                  <Link to={`/products/${product.id}`}>
                    <button onClick={() => {window.scrollTo({ top: 0, behavior: "smooth" }); }}
                     className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
