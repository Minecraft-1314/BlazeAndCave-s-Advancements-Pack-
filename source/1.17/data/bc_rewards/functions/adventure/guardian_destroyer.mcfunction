execute if score reward bac_settings matches 1 run give @s minecraft:prismarine_shard 8
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +8 ","extra":[{"text":"item.minecraft.prismarine_shard"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:prismarine_crystals 8
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +8 ","extra":[{"text":"item.minecraft.prismarine_crystals"}]}
execute if score exp bac_settings matches 1 run xp add @s 50
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +50 ","extra":[{"text":"经验"}]}
scoreboard players add @s bac_advancements 1
