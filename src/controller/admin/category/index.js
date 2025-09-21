

module.exports ={
   createCategory:require('./CreateCategory.controller'),
   updateCategory:require('./updateCategory.controller'),
   DeleteCategory:require('./DeleteCategory.controller'),
   CategoryList:require('./CategoryList.controller'),

   createSubCategory:require('./CreateSubCategory.controller'),
   updateSubCategory:require('./updateSubCategory.controller'),
   DeleteSubCategory:require('./DeleteSubCategory.controller'),
   SubCategoryList:require('./SubCategoryList.controller')
}