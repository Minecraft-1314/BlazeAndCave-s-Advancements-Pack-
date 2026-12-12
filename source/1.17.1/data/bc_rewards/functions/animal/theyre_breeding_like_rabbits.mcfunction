execute if score reward bac_settings matches 1 run give @s minecraft:carrot 2
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +2 ","extra":[{"text":"物品.minecraft.胡萝卜"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:rabbit 1
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +1 ","extra":[{"text":"物品.minecraft.兔子"}]}
scoreboard players add @s bac_advancements 1
