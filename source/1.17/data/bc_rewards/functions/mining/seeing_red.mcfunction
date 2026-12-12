execute if score reward bac_settings matches 1 run give @s minecraft:redstone 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"物品.minecraft.红石"}]}
scoreboard players add @s bac_advancements 1
