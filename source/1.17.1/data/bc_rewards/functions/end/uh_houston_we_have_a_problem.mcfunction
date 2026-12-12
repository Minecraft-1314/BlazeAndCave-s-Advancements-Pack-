execute if score reward bac_settings matches 1 run give @s minecraft:firework_rocket 32
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +32 ","extra":[{"text":"item.minecraft.firework_rocket"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:enchanted_book{StoredEnchantments:[{id:"minecraft:feather_falling",lvl:4}]} 1
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +1 ","extra":[{"text":"附魔.minecraft.feather_falling"},{"text":" "},{"text":"结界.4级"},{"text":" "},{"text":"item.minecraft.enchanted_book"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:elytra{Enchantments:[{id:"minecraft:unbreaking",lvl:3}]} 1
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +1 ","extra":[{"text":"结界.minecraft.坚不可摧"},{"text":" "},{"text":"结界.3级"},{"text":" "},{"text":"item.minecraft.鞘翅"}]}
execute if score exp bac_settings matches 1 run xp add @s 50
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +50 ","extra":[{"text":"经验"}]}
scoreboard players add @s bac_advancements 1
