import { useState } from 'react'
import { motion } from 'motion/react'
import { Search, Plus, Star, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { recipes } from '@/lib/mock-data'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function RecipesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRecipe, setSelectedRecipe] = useState<string | null>(null)

  const builtInRecipes = recipes.filter((r) => !r.isCustom)
  const customRecipes = recipes.filter((r) => r.isCustom)

  const filterRecipes = (recipeList: typeof recipes) =>
    recipeList.filter((r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold">Recipes</h1>
          <p className="text-muted-foreground">
            Transform your content with pre-built or custom workflows.
          </p>
        </div>
        <Button variant="glow" className="gap-2">
          <Plus className="h-4 w-4" />
          Create Recipe
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Recipes</TabsTrigger>
          <TabsTrigger value="custom">My Recipes</TabsTrigger>
          <TabsTrigger value="popular">Popular</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {/* Built-in Recipes */}
          <div>
            <h2 className="font-serif text-xl font-semibold mb-4">
              Built-in Recipes
            </h2>
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {filterRecipes(builtInRecipes).map((recipe) => (
                <motion.div key={recipe.id} variants={item}>
                  <Card
                    className={`cursor-pointer transition-all hover:shadow-lg ${
                      selectedRecipe === recipe.id
                        ? 'ring-2 ring-primary'
                        : 'hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedRecipe(recipe.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <span className="text-4xl">{recipe.icon}</span>
                        <Badge variant="secondary">Built-in</Badge>
                      </div>
                      <h3 className="font-semibold mb-2">{recipe.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {recipe.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {recipe.inputTypes.map((type) => (
                          <Badge key={type} variant="outline" className="text-xs">
                            {type}
                          </Badge>
                        ))}
                        <span className="text-muted-foreground">→</span>
                        {recipe.outputPlatforms.slice(0, 3).map((platform) => (
                          <Badge key={platform} variant="outline" className="text-xs">
                            {platform}
                          </Badge>
                        ))}
                        {recipe.outputPlatforms.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{recipe.outputPlatforms.length - 3}
                          </Badge>
                        )}
                      </div>
                      <Button
                        variant={selectedRecipe === recipe.id ? 'glow' : 'outline'}
                        className="w-full gap-2"
                      >
                        Use Recipe
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Custom Recipes */}
          {customRecipes.length > 0 && (
            <div>
              <h2 className="font-serif text-xl font-semibold mb-4">
                My Custom Recipes
              </h2>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                {filterRecipes(customRecipes).map((recipe) => (
                  <motion.div key={recipe.id} variants={item}>
                    <Card
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        selectedRecipe === recipe.id
                          ? 'ring-2 ring-primary'
                          : 'hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedRecipe(recipe.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <span className="text-4xl">{recipe.icon}</span>
                          <Badge variant="default">Custom</Badge>
                        </div>
                        <h3 className="font-semibold mb-2">{recipe.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {recipe.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {recipe.inputTypes.map((type) => (
                            <Badge key={type} variant="outline" className="text-xs">
                              {type}
                            </Badge>
                          ))}
                          <span className="text-muted-foreground">→</span>
                          {recipe.outputPlatforms.slice(0, 3).map((platform) => (
                            <Badge key={platform} variant="outline" className="text-xs">
                              {platform}
                            </Badge>
                          ))}
                        </div>
                        <Button
                          variant={selectedRecipe === recipe.id ? 'glow' : 'outline'}
                          className="w-full gap-2"
                        >
                          Use Recipe
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="custom">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {customRecipes.length > 0 ? (
              filterRecipes(customRecipes).map((recipe) => (
                <Card key={recipe.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-4xl">{recipe.icon}</span>
                      <Badge>Custom</Badge>
                    </div>
                    <h3 className="font-semibold mb-2">{recipe.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {recipe.description}
                    </p>
                    <Button variant="outline" className="w-full gap-2">
                      Use Recipe
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Plus className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium mb-2">No custom recipes yet</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first custom recipe to automate your unique workflow.
                </p>
                <Button variant="glow" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Create Recipe
                </Button>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="popular">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {filterRecipes(builtInRecipes).slice(0, 6).map((recipe, index) => (
              <motion.div key={recipe.id} variants={item}>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-4xl">{recipe.icon}</span>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm">{(4.5 + index * 0.1).toFixed(1)}</span>
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2">{recipe.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {recipe.description}
                    </p>
                    <Button variant="outline" className="w-full gap-2">
                      Use Recipe
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

